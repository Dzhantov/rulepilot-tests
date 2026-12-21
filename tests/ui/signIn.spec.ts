import { test } from '@playwright/test';
import { SIGN_IN_PATH, APP_PATH } from '../../config/routes';
import { SignInPage } from '../../pages/SignInPage';
import { PortfolioPage } from '../../pages/PortfolioPage';
import { SignInSteps } from '../../steps/SignInPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';

const INVALID_PASSWORD = 'invalid-password';
const EXPECTED_INVALID_CREDENTIALS_ERROR_MESSAGE = 'Invalid email or password.';

test.describe('SignIn tests', () => {

  test.beforeEach(async ({ context, baseURL }) => {
    await configureStagingAccess(context, baseURL);
  });

  test('User can sign in with valid credentials', async ({ page }) => {

    const email = process.env.TEST_SIGN_IN_EMAIL;
    const password = process.env.TEST_SIGN_IN_PASSWORD;

    if (!email || !password) {
      throw new Error('Set TEST_SIGN_IN_EMAIL and TEST_SIGN_IN_PASSWORD');
    }

    const signInPage = new SignInPage(page);
    const signInSteps = new SignInSteps(page, signInPage);
    await signInPage.open();
    await signInPage.signIn(email, password);
    await signInSteps.verifyExpectedSignInPageUrl(APP_PATH);
    await signInSteps.verifyPortfolioVisible(new PortfolioPage(page));
  });

  test('User sees an error message when signing in with invalid credentials', async ({ page})=> {

    const email = process.env.TEST_SIGN_IN_EMAIL;
    const signInPage = new SignInPage(page);
    const signInSteps = new SignInSteps(page, signInPage);
    
    await signInPage.open();
    await signInSteps.verifySignInPageVisible();
    await signInPage.signIn(email!, INVALID_PASSWORD);
    await signInSteps.verifyInvalidCredentialsErrorMessage(EXPECTED_INVALID_CREDENTIALS_ERROR_MESSAGE);
  });

  test('Unauthenticated user is redirected to sign in when opening a protected page', async ({ page }) => {
    const signInPage = new SignInPage(page);
    const signInSteps = new SignInSteps(page, signInPage);

    await page.goto(APP_PATH);
    await signInSteps.verifyExpectedSignInPageUrl(SIGN_IN_PATH);
    await signInSteps.verifySignInPageVisible();
  });
});
