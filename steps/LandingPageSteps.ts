import { expect, test, type Page } from '@playwright/test';
import type { LandingPage } from '../pages/LandingPage';

export class LandingSteps {
  constructor(
    private readonly page: Page,
    private readonly landingPage: LandingPage,
  ) {}

  async openRegistrationFromLanding() {
    await test.step('Open registration from the landing page', async () => {
      await this.landingPage.open();
      await this.landingPage.openSignUp();
    });
  }

  async verifyExpectedLandingPageUrl(expectedURL: string) {
    await expect(this.page).toHaveURL(expectedURL);
  }

  async verifyCreateWorkspaceButtonVisible() {
    await expect(this.landingPage.createWorkspaceButton).toBeVisible();
  }

  async verifyLandingPageHeading() {
    await expect(this.landingPage.heading).toBeVisible();
  }

  async verifySignInLinkOnLandingPage() {
    await expect(this.landingPage.signInLink).toBeVisible();
  }

  async verifyCreateWorkspaceLinkOnLandingPage() {
    await expect(this.landingPage.createWorkspaceLink).toBeVisible();
  }
}
