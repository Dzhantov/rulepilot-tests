import type { Locator, Page } from '@playwright/test';
import { FORGOT_PASSWORD_PATH } from '../config/routes';

export const UNREGISTERED_EMAIL = 'rulepilot-reset-test@example.com';
export const MALFORMED_EMAIL = 'rulepilot--test@';
export const EXPECTED_RESET_CONFIRMATION = 'If that email is registered, we sent a reset code.';

export class ForgotPasswordPage {

    readonly heading: Locator;
    readonly emailInput: Locator;
    readonly sendResetPasswordButton: Locator;
    readonly signInLinkOnForgotPasswordPage: Locator;
    readonly resetRequestStatus: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', { 
            level: 1,
            name: 'Reset your password',
            exact: true,
        });
        this.emailInput = page.getByLabel('Email', { exact: true});
        this.sendResetPasswordButton = page.getByRole('button', { name: 'Send reset code', exact: true});
        this.signInLinkOnForgotPasswordPage = page.getByRole('link', { name: 'Sign in', exact: true});
        this.resetRequestStatus = page.getByRole('main').getByRole('status');
    }

    async goToForgotPasswordPageFromLandingPage() {
         await this.page.goto(FORGOT_PASSWORD_PATH);
    }

    async requestPasswordReset(email: string) {
        await this.emailInput.fill(email);
        await this.sendResetPasswordButton.click();
    }

    async clickSignInLink() {
        await this.signInLinkOnForgotPasswordPage.click();
    }
}
