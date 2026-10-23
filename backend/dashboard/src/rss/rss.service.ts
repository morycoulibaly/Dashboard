import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import Parser from 'rss-parser';

type FeedItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
  contentSnippet?: string;
  source?: string;
};

const FEED_SOURCES = [
  { title: 'Frandroid', url: 'https://www.frandroid.com/feed' },
  { title: 'Phonandroid', url: 'https://www.phonandroid.com/feed' },
  { title: 'Clubic', url: 'https://www.clubic.com/feed/news.rss' },
  { title: 'Les Numériques', url: 'https://www.lesnumeriques.com/rss.xml' },
];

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

    try {
      const feeds = await Promise.allSettled(
        FEED_SOURCES.map(async (source) => ({
          source: source.title,
          items: (await this.parser.parseURL(source.url)).items,
        })),
      );
      const items = feeds.flatMap((result) =>
        result.status === 'fulfilled'
          ? result.value.items.map((item) => ({ ...item, source: result.value.source }))
          : [],
      );
      if (items.length === 0) throw new Error('Aucun flux RSS disponible');
      items.sort((a, b) => Date.parse(b.isoDate || b.pubDate || '') - Date.parse(a.isoDate || a.pubDate || ''));
      this.cachedFeed = {
        title: 'Actualités tech',
        items: items.slice(0, 30).map((item) => ({
          title: item.title,
          link: item.link,
          pubDate: item.pubDate,
          isoDate: item.isoDate,
          contentSnippet: item.contentSnippet,
          source: item.source,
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
