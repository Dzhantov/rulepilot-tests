import { test } from '@playwright/test';
import { PublicDiscoveryClient } from '../../api/clients/PublicDiscoveryClient';
import { PublicDiscoverySteps } from '../../steps/api/PublicDiscoverySteps';
import { configureStagingRequestAccess } from '../support/stagingAccess';

test.describe('Public discovery API', () => {
    test.beforeEach(async ({ request, baseURL }) => {
        await configureStagingRequestAccess(request, baseURL);
    });

    test('Sitemap lists the home page', async ({ request }) => {
        const discoverySteps = new PublicDiscoverySteps(new PublicDiscoveryClient(request));

        await discoverySteps.verifySitemapListsTheHomePage();
    });

    test('Robots file includes directives for the default crawler', async ({ request }) => {
        const discoverySteps = new PublicDiscoverySteps(new PublicDiscoveryClient(request));

        await discoverySteps.verifyRobotsHasDefaultCrawlerDirectives();
    });
});
