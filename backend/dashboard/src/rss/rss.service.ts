import { BadRequestException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { lookup } from 'node:dns/promises';
import { randomUUID } from 'node:crypto';
import Parser from 'rss-parser';
import { UsersService } from '../user/user.service';

type FeedItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
  contentSnippet?: string;
  source?: string;
};
type UserFeed = { id: string; name: string; url: string };
type FeedResult = { title: string; items: FeedItem[]; fetchedAt: string };

@Injectable()
export class RssService {
  private readonly parser = new Parser<Record<string, never>, FeedItem>();
  private readonly feedCache = new Map<string, { feed: FeedResult; cachedAt: number }>();
  private readonly cacheDuration = 24 * 60 * 60 * 1000;

  constructor(private readonly usersService: UsersService) {}

  getSources(userId: string) {
    return this.usersService.getRssFeeds(userId);
  }

  async addSource(userId: string, name: string, rawUrl: string) {
    const cleanName = name.trim();
    if (!cleanName || cleanName.length > 80) {
      throw new BadRequestException('Le nom doit contenir entre 1 et 80 caractères.');
    }
    let url: URL;
    let parsed;
    try {
      url = await this.validatePublicUrl(rawUrl);
      parsed = await this.parsePublicFeed(url.toString());
    } catch {
      throw new BadRequestException('Cette adresse ne renvoie pas un flux RSS ou Atom lisible.');
    }
    if (!parsed.items?.length) {
      throw new BadRequestException('Le flux est valide, mais ne contient aucun article.');
    }
    const current = await this.usersService.getRssFeeds(userId);
    if (current.some((source) => source.url === url.toString())) {
      throw new BadRequestException('Ce flux est déjà dans votre liste.');
    }
    const updated = await this.usersService.saveRssFeeds(userId, [
      ...current,
      { id: randomUUID(), name: cleanName, url: url.toString() },
    ]);
    return updated;
  }

  async removeSource(userId: string, id: string) {
    const current = await this.usersService.getRssFeeds(userId);
    const updated = await this.usersService.saveRssFeeds(
      userId,
      current.filter((source) => source.id !== id),
    );
    return updated;
  }

  private async validatePublicUrl(rawUrl: string) {
    let url: URL;
    try {
      url = new URL(rawUrl);
    } catch {
      throw new BadRequestException('Saisissez une URL complète vers un flux RSS ou Atom.');
    }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new BadRequestException('Seules les URL HTTP(S) publiques sont acceptées.');
    }
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) {
      throw new BadRequestException('L’adresse doit pointer vers un site public.');
    }
    let addresses;
    try {
      addresses = await lookup(host, { all: true });
    } catch {
      throw new BadRequestException('Le nom de domaine de cette adresse est introuvable.');
    }
    const isPrivateAddress = (address: string) =>
      address === '::1' || address === '0.0.0.0' || address.startsWith('127.') ||
      address.startsWith('10.') || address.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(address) || address.startsWith('169.254.') ||
      address.startsWith('fc') || address.startsWith('fd') || address.startsWith('fe80:');
    if (addresses.length === 0 || addresses.some(({ address }) => isPrivateAddress(address))) {
      throw new BadRequestException('L’adresse doit pointer vers un site public.');
    }
    return url;
  }

  private async parsePublicFeed(url: string) {
    await this.validatePublicUrl(url);
    const response = await fetch(url, {
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Flux HTTP ${response.status}`);
    return this.parser.parseString(await response.text());
  }

  async getFeed(userId: string, selectedIds?: string[]) {
    const sources: UserFeed[] = await this.usersService.getRssFeeds(userId);
    const selected = selectedIds ? sources.filter((source) => selectedIds.includes(source.id)) : sources;
    const cacheKey = `${userId}:${selected.map(({ id }) => id).sort().join(',')}`;
    const cached = this.feedCache.get(cacheKey);
    if (cached && Date.now() - cached.cachedAt < this.cacheDuration) return cached.feed;
    if (selected.length === 0) {
      return { title: 'Actualités', items: [], fetchedAt: new Date().toISOString() };
    }

    try {
      const results = await Promise.allSettled(selected.map(async (source) => ({
        name: source.name,
        items: (await this.parsePublicFeed(source.url)).items,
      })));
      const successful = results.filter((result) => result.status === 'fulfilled');
      if (successful.length === 0) throw new Error('Aucun flux disponible');
      const items = results.flatMap((result) =>
        result.status === 'fulfilled'
          ? result.value.items.map((item) => ({ ...item, source: result.value.name }))
          : [],
      );
      items.sort((a, b) => Date.parse(b.isoDate || b.pubDate || '') - Date.parse(a.isoDate || a.pubDate || ''));
      const feed = {
        title: 'Actualités',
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
      this.feedCache.set(cacheKey, { feed, cachedAt: Date.now() });
      return feed;
    } catch {
      throw new ServiceUnavailableException('Le flux RSS est momentanément indisponible.');
    }
  }
}
