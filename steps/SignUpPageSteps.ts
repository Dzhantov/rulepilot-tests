import { expect } from '@playwright/test';
import type { SignUpPage } from '../pages/SignUpPage';

export class SignUpSteps {
    constructor(private readonly signUpPage: SignUpPage) {}

    async verifyValidationError(expectedMessage: string) {
        await expect(this.signUpPage.validationAlert).toBeVisible();
        await expect(this.signUpPage.validationAlert).toHaveText(expectedMessage);
    }
}
