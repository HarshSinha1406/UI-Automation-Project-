import { type Page } from '@playwright/test';
import { BasePage } from './base-page';
import { SearchLocators } from '../locators/SearchLocators';

export class SearchPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async searchKeyword(keyword: string): Promise<void> {
    const searchInput = this.page.locator(SearchLocators.searchInput);

    await this.waitForVisible(searchInput, 'search input');
    await this.fill(searchInput, keyword, 'search input');
    await searchInput.press('Enter');
  }
}
