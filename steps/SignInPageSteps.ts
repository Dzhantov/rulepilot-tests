import { expect, type Page } from '@playwright/test';
import type { SignInPage } from '../pages/SignInPage';
import type { PortfolioPage } from '../pages/PortfolioPage';

export class SignInSteps {
    constructor(
        private readonly page: Page,
        private readonly signInPage: SignInPage,
    ) {}

    async verifyExpectedSignInPageUrl(expectedURL: string) {
        await expect(this.page).toHaveURL(expectedURL);
    }

    async verifyPortfolioVisible(portfolio: PortfolioPage) {
        await expect(portfolio.heading).toBeVisible();
    }

    async verifySignInPageVisible() {
        await expect(this.signInPage.heading).toBeVisible();
        await expect(this.signInPage.emailInput).toBeVisible();
        await expect(this.signInPage.createAccountLink).toBeVisible();
        await expect(this.signInPage.forgotPasswordLink).toBeVisible();
    }

    async verifyInvalidCredentialsErrorMessage(expectedErrorMessage: string) {
        await expect(this.signInPage.errorMessageWrongCredentials).toHaveText(expectedErrorMessage);
    }
}
