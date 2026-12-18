import { test } from '@playwright/test';
import { FORGOT_PASSWORD_PATH, SIGN_IN_PATH } from '../../config/routes';
import { SignInSteps } from '../../steps/SignInPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';
import { SignInPage } from '../../pages/SignInPage';
import { ForgotPasswordPage } from '../../pages/ForgotPasswordPage';
import { ForgotPasswordSteps } from '../../steps/ForgotPasswordPageSteps';
import { UNREGISTERED_EMAIL, EXPECTED_RESET_CONFIRMATION, MALFORMED_EMAIL } from '../../pages/ForgotPasswordPage';



test.describe('Forgot Password Page tests', () => {


    test.beforeEach(async ({ context, baseURL }) => {
        await configureStagingAccess(context, baseURL);
    });

    test('User can open the forgot password page from sign in page', async ({ page }) => {

        const signInPage = new SignInPage(page);
        const signInSteps = new SignInSteps(page, signInPage);
        const forgotPasswordSteps = new ForgotPasswordSteps(new ForgotPasswordPage(page));

        await signInPage.open();

        await signInPage.clickForgotPasswordLink();

        await signInSteps.verifyExpectedSignInPageUrl(FORGOT_PASSWORD_PATH);
        await forgotPasswordSteps.verifyForgotPasswordElements();
    });


    test('User sees a confirmation after requesting a password reset', async ({ page }) => {
        const forgotPasswordPage = new ForgotPasswordPage(page);
        const forgotPasswordSteps = new ForgotPasswordSteps(forgotPasswordPage);

        await forgotPasswordPage.goToForgotPasswordPageFromLandingPage();

        await forgotPasswordPage.requestPasswordReset(UNREGISTERED_EMAIL);

        await forgotPasswordSteps.verifyResetRequestConfirmation(EXPECTED_RESET_CONFIRMATION);
    });

    test('User sees correct error message after requesting password reset with malformed email', async ({ page }) => {

        const forgotPasswordPage = new ForgotPasswordPage(page);
        const forgotPasswordSteps = new ForgotPasswordSteps(forgotPasswordPage);

        await forgotPasswordPage.goToForgotPasswordPageFromLandingPage();

        await forgotPasswordPage.requestPasswordReset(MALFORMED_EMAIL);

        await forgotPasswordSteps.verifyEmailFormatIsInvalid();

    });
    test('User can return to sign in from the forgot password page', async ({ page }) => {
        
        const forgotPasswordPage = new ForgotPasswordPage(page);
        const signInPage = new SignInPage(page);
        const signInSteps = new SignInSteps(page, signInPage);

        await forgotPasswordPage.goToForgotPasswordPageFromLandingPage();
        await forgotPasswordPage.clickSignInLink();

        await signInSteps.verifyExpectedSignInPageUrl(SIGN_IN_PATH);
        await signInSteps.verifySignInPageVisible();
    });
});
