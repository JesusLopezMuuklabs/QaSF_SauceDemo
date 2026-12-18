import { type Locator, type Page } from '@playwright/test';

/** Behaviour shared by every page object. */
export abstract class BasePage {
  /** Path relative to baseURL, used by `goto()` and URL assertions. */
  abstract readonly path: string;

  readonly title: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId('title');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  /** URL matcher for `expect(page).toHaveURL(...)`. */
  get urlPattern(): RegExp {
    return new RegExp(`${this.path.replace(/\./g, '\\.')}$`);
  }
}
