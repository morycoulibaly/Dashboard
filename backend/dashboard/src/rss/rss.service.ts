import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import Parser from 'rss-parser';

type FeedItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
  contentSnippet?: string;
};

@Injectable()
export class RssService {
  private readonly parser = new Parser<Record<string, never>, FeedItem>();
  private cachedFeed: { title: string; items: FeedItem[]; fetchedAt: string } | null = null;
  private cachedAt = 0;
  private readonly cacheDuration = 24 * 60 * 60 * 1000;

  async getFeed() {
    if (this.cachedFeed && Date.now() - this.cachedAt < this.cacheDuration) {
      return this.cachedFeed;
    }

    const url = process.env.RSS_FEED_URL || 'https://www.lemonde.fr/rss/tag/afrique.xml';
    try {
      const feed = await this.parser.parseURL(url);
      this.cachedFeed = {
        title: feed.title || 'Actualités',
        items: feed.items.slice(0, 5).map((item) => ({
          title: item.title,
          link: item.link,
          pubDate: item.pubDate,
          isoDate: item.isoDate,
          contentSnippet: item.contentSnippet,
        })),
        fetchedAt: new Date().toISOString(),
      };
      this.cachedAt = Date.now();
      return this.cachedFeed;
    } catch {
      throw new ServiceUnavailableException('Le flux RSS est momentanément indisponible.');
    }
  }
}
