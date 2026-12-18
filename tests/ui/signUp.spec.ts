import { test } from '@playwright/test';
import { SignUpPage } from '../../pages/SignUpPage';
import { SignUpSteps } from '../../steps/SignUpPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';
import { WORKSPACE_NAME, SIGN_UP_EMAIL, SHORT_PASSWORD, EXPECTED_PASSWORD_ERROR } from '../../pages/SignUpPage';


test.describe('Sign up', () => {
    test.beforeEach(async ({ context, baseURL }) => {
        await configureStagingAccess(context, baseURL);
    });

    test('User sees a validation error when signing up with a short password', async ({ page }) => {
        const signUpPage = new SignUpPage(page);
        const signUpSteps = new SignUpSteps(signUpPage);

        await signUpPage.open();
        await signUpPage.signUp(WORKSPACE_NAME, SIGN_UP_EMAIL, SHORT_PASSWORD);

        await signUpSteps.verifyValidationError(EXPECTED_PASSWORD_ERROR);
    });
});
