import { Body, Controller, Delete, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RssService } from './rss.service';

@Controller('rss')
@UseGuards(JwtAuthGuard)
export class RssController {
  constructor(private readonly rssService: RssService) {}

  @Get()
  getFeed(@Req() req, @Query('sources') sources?: string) {
    return this.rssService.getFeed(req.user.id, sources === undefined ? undefined : sources.split(','));
  }

  @Get('sources')
  getSources(@Req() req) {
    return this.rssService.getSources(req.user.id);
  }

  @Post('sources')
  addSource(@Req() req, @Body() body: { name?: string; url?: string }) {
    return this.rssService.addSource(req.user.id, body.name || '', body.url || '');
  }

  @Delete('sources/:id')
  removeSource(@Req() req, @Param('id') id: string) {
    return this.rssService.removeSource(req.user.id, id);
  }
}
