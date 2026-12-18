import { expect } from '@playwright/test';
import type { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

export class ForgotPasswordSteps {
  constructor(private readonly forgotPasswordPage: ForgotPasswordPage) {}

  async verifyForgotPasswordElements() {
    await expect(this.forgotPasswordPage.heading).toBeVisible();
    await expect(this.forgotPasswordPage.emailInput).toBeVisible();
    await expect(this.forgotPasswordPage.sendResetPasswordButton).toBeVisible();
    await expect(this.forgotPasswordPage.signInLinkOnForgotPasswordPage).toBeVisible();
  }

  async verifyResetRequestConfirmation(expectedMessage: string) {
    await expect(this.forgotPasswordPage.resetRequestStatus).toContainText(expectedMessage);
  }

  //check invalid type format instead of exact text of the message, because messages can be different for different language or browser.
  async verifyEmailFormatIsInvalid() {
     expect(await this.forgotPasswordPage.emailInput.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
  }
}
