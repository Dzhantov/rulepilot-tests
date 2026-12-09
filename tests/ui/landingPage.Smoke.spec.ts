import { test, expect } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage';
import { LandingSteps } from '../../steps/LandingPageSteps';

test.describe('Public landing page', () => {
    
    test('shows the heading and authentication links', async ({ page }) => {
        const landingPage = new LandingPage(page);
        
        const response = await landingPage.open();

        expect(response?.status()).toBe(200);
        await expect(landingPage.heading).toBeVisible();
        await expect(landingPage.signInLink).toBeVisible();
        await expect(landingPage.createWorkspaceLink).toBeVisible();
    });

    test('opens registration from the navigation', async ({ page, baseURL }) => {
    if (!baseURL) {
      throw new Error('Missing baseURL configuration.');
    }

    const landingPage = new LandingPage(page);
    const landingSteps = new LandingSteps(landingPage);

    await landingSteps.openRegistrationFromLanding();

    const expectedURL = new URL('/sign-up', baseURL).toString();
    await expect(page).toHaveURL(expectedURL);
  });
});