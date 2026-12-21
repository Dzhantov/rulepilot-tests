import type { APIRequestContext } from '@playwright/test';
import { ROBOTS_PATH, SITEMAP_PATH } from '../../config/apiRoutes';

export class PublicDiscoveryClient {
    constructor(private readonly request: APIRequestContext) {}

    getSitemap() {
        return this.request.get(SITEMAP_PATH, { maxRedirects: 0 });
    }

    getRobots() {
        return this.request.get(ROBOTS_PATH, { maxRedirects: 0 });
    }
}
