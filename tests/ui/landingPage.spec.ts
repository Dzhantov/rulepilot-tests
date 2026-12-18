import { test } from '@playwright/test';
import { SIGN_IN_PATH, SIGN_UP_PATH } from '../../config/routes';
import { LandingPage } from '../../pages/LandingPage';
import { LandingSteps } from '../../steps/LandingPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';


test.describe('Public landing page', () => {
  test.beforeEach(async ({ context, baseURL }) => {
    await configureStagingAccess(context, baseURL);
  });

  test('shows the heading and authentication links', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const landingSteps = new LandingSteps(page, landingPage);

    await landingPage.open();

    await landingSteps.verifyLandingPageHeading();
    await landingSteps.verifySignInLinkOnLandingPage();
    await landingSteps.verifyCreateWorkspaceLinkOnLandingPage();
  });

  test('Create workspace link opens the sign-up page', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const landingSteps = new LandingSteps(page, landingPage);

    await landingSteps.openRegistrationFromLanding();

    await landingSteps.verifyExpectedLandingPageUrl(SIGN_UP_PATH);
    await landingSteps.verifyCreateWorkspaceButtonVisible();
  });

  test('User can open the sign-in page from landing page', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const landingSteps = new LandingSteps(page, landingPage);

    await landingPage.open();
    await landingPage.openSignIn();

    await landingSteps.verifyExpectedLandingPageUrl(SIGN_IN_PATH);

  });
});
