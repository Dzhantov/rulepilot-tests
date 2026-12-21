import type { Locator, Page } from '@playwright/test';

export class PortfolioPage {
  readonly heading: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Portfolio overview', exact: true });
  }
}
