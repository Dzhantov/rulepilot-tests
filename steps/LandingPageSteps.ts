import { test } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';

export class LandingSteps {
  constructor(private readonly landingPage: LandingPage) {}

  async openRegistrationFromLanding() {
    await test.step('Open registration from the landing page', async () => {
      await this.landingPage.open();
      await this.landingPage.openSignUp();
    });
  }
}