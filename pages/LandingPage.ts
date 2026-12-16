import { expect, type Locator, type Page } from "@playwright/test";

export class LandingPage {
    readonly heading: Locator;
    readonly signInLink: Locator;
    readonly createWorkspaceLink: Locator;
    readonly createWorkspaceButton: Locator;

    constructor(private readonly page: Page) {
        const navigation = page.getByRole('navigation');

        this.heading = page.getByRole('heading', { level: 1});

        this.signInLink = navigation.getByRole('link', {
            name: 'Sign in',
            exact: true,
        });

        this.createWorkspaceLink = navigation.getByRole('link' , {
            name: 'Create workspace',
            exact: true,
        });

        this.createWorkspaceButton = page.getByRole('button', {
            name: 'Create workspace',
            exact: true,
        });


    }

    async open() {
        return this.page.goto('/', { 
            waitUntil: 'domcontentloaded'
        });
    }

    async openSignUp() {
        await this.createWorkspaceLink.click();
    }

    async openSignIn() {
        await this.signInLink.click();
    }

    async verifyExpectedLandingPageUrl(expectedURL: string) {
        await expect(this.page).toHaveURL(expectedURL);
    }

    async verifyCreateWorkspaceButtonVisible() {
        await expect(this.createWorkspaceButton).toBeVisible();
    }

    async verifyLandingPageHeading() {
        await expect(this.heading).toBeVisible();
    }

    async verifySignInLinkOnLandingPage() {
        await expect(this.signInLink).toBeVisible();
    }

    async verifyCreateWorkspaceLinkOnLandingPage() {
        await expect(this.createWorkspaceLink).toBeVisible();
    }
}