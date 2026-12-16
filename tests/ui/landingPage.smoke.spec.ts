import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage';
import { LandingSteps } from '../../steps/LandingPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';

const EXPECTED_SIGN_UP_URL = '/sign-up'
const EXPECTED_SIGN_IN_URL = '/sign-in'

test.describe('Public landing page', () => {
  test.beforeEach(async ({ context, baseURL }) => {
    await configureStagingAccess(context, baseURL);
  });

  test('shows the heading and authentication links', async ({ page }) => {

    const landingPage = new LandingPage(page);

    await landingPage.open();

    await landingPage.verifyLandingPageHeading();
    await landingPage.verifySignInLinkOnLandingPage();
    await landingPage.verifyCreateWorkspaceLinkOnLandingPage();
  });

  test('Create workspace link opens the sign-up page', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const landingSteps = new LandingSteps(landingPage);

    await landingSteps.openRegistrationFromLanding();

    await landingPage.verifyExpectedLandingPageUrl(EXPECTED_SIGN_UP_URL);
    await landingPage.verifyCreateWorkspaceButtonVisible();
  });

  test('User can open the sign-in page from landing page', async ({ page }) => {

    const landingPage = new LandingPage(page);

    await landingPage.open();
    await landingPage.openSignIn();

    await landingPage.verifyExpectedLandingPageUrl(EXPECTED_SIGN_IN_URL);

  });
});
