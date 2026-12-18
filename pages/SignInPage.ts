import type { Locator, Page } from '@playwright/test';
import { SIGN_IN_PATH } from '../config/routes';

export class SignInPage {
    readonly heading: Locator;
    readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly submitButton: Locator;
    readonly errorMessageWrongCredentials: Locator;
    readonly createAccountLink: Locator;
    readonly forgotPasswordLink: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', {
            level: 1,
            name: 'Sign in to RulePilot',
            exact: true,
        });
        this.emailInput = page.getByLabel('Email', { exact: true });
        this.passwordInput = page.getByLabel('Password', { exact: true });
        this.submitButton = page.getByRole('button', { name: 'Sign in', exact: true });
        this.errorMessageWrongCredentials = page.locator('form').getByRole('alert');
        this.createAccountLink = page.getByText('Need an account? Create one', { exact: true })
            .getByRole('link', { name: 'Create one', exact: true });
        this.forgotPasswordLink = page.getByText('Forgot your password? Reset it', { exact: true })
            .getByRole('link', { name: 'Reset it', exact: true });
    }

    async open() {
        await this.page.goto(SIGN_IN_PATH);
    }

    async signIn(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

    async clickForgotPasswordLink() {
        await this.forgotPasswordLink.click();
    }
}
