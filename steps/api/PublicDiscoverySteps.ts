import { expect } from '@playwright/test';
import type { PublicDiscoveryClient } from '../../api/clients/PublicDiscoveryClient';

const OK_STATUS = 200;
const XML_CONTENT_TYPE = /^(?:application|text)\/xml\b/i;
const ROBOTS_CONTENT_TYPE = /^text\/plain\b/i;
const SITEMAP_URL_SET = /<urlset\b[^>]*>[\s\S]*<\/urlset>\s*$/;
const SITEMAP_HOME_ENTRY = /<loc>\s*https?:\/\/[^\s/<]+\/?\s*<\/loc>/;
const ROBOTS_USER_AGENT = /^User-agent:\s*\*\s*$/im;

export class PublicDiscoverySteps {
    constructor(private readonly client: PublicDiscoveryClient) {}

    async verifySitemapListsTheHomePage() {
        const response = await this.client.getSitemap();

        expect(response.status()).toBe(OK_STATUS);
        expect(response.headers()['content-type']).toMatch(XML_CONTENT_TYPE);

        const body = await response.text();
        expect(body).toMatch(SITEMAP_URL_SET);
        expect(body).toMatch(SITEMAP_HOME_ENTRY);
    }

    async verifyRobotsHasDefaultCrawlerDirectives() {
        const response = await this.client.getRobots();

        expect(response.status()).toBe(OK_STATUS);
        expect(response.headers()['content-type']).toMatch(ROBOTS_CONTENT_TYPE);
        expect(await response.text()).toMatch(ROBOTS_USER_AGENT);
    }
}
