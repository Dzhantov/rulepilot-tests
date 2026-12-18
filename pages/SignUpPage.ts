import type { Locator, Page } from '@playwright/test';
import { SIGN_UP_PATH } from '../config/routes';

export const WORKSPACE_NAME = 'RulePilot test workspace';
export const SIGN_UP_EMAIL = 'rulepilot-sign-up-test@example.com';
export const SHORT_PASSWORD = 'Short123!';
export const EXPECTED_PASSWORD_ERROR = 'Password must be at least 12 characters long.';

export class SignUpPage {
    readonly heading: Locator;
    readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly workspaceNameInput: Locator;
    private readonly submitButton: Locator;
    readonly validationAlert: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', {
            level: 1,
            name: 'Create your RulePilot workspace',
            exact: true,
        });
        this.emailInput = page.getByLabel('Email', { exact: true });
        this.passwordInput = page.locator('input[name="password"]');
        this.workspaceNameInput = page.getByLabel('Workspace name', { exact: true });
        this.submitButton = page.getByRole('button', { name: 'Create workspace', exact: true });
        this.validationAlert = page.locator('form').getByRole('alert');
    }

    async open() {
        await this.page.goto(SIGN_UP_PATH);
    }

    async signUp(workspaceName: string, email: string, password: string) {
        await this.workspaceNameInput.fill(workspaceName);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

}




