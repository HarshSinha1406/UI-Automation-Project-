import { type Page } from '@playwright/test';
import { BasePage } from './base-page';
import { HeaderLocators, type HeaderLocatorKey } from '../locators/HeaderLocators';
import { Logger } from '../utils/logger';
import { FrameworkConstants, UrlPatterns } from '../constants/framework.constants';

export class HeaderPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async clickHeaderLink(linkName: HeaderLocatorKey): Promise<void> {
    const linkLocator = this.page.locator(HeaderLocators[linkName]);
    const activeLink = await this.getFirstVisible(linkLocator);
    await this.click(activeLink, `header link ${String(linkName)}`);
  }

  async openTheFirmPage(): Promise<void> {
    const theFirmTopLevelLink = this.page.locator(HeaderLocators.theFirmLink).first();
    const theFirmOverviewLink = this.page.locator(HeaderLocators.theFirmOverviewLink).first();

    // The desktop top-level link is "#" on this site; click it first in case JS opens and routes.
    await this.click(theFirmTopLevelLink, 'The Firm top-level link');

    try {
      await this.page.waitForURL(UrlPatterns.theFirm, { timeout: FrameworkConstants.defaultTimeouts.assertion });
      return;
    } catch {
      Logger.info('Top-level The Firm link did not navigate; attempting submenu destination');
    }

    if (await theFirmOverviewLink.isVisible()) {
      await this.click(theFirmOverviewLink, 'The Firm overview link');
      await this.page.waitForURL(UrlPatterns.theFirm, { timeout: FrameworkConstants.defaultTimeouts.urlWait });
      return;
    }

    const fallbackHref = await theFirmOverviewLink.getAttribute('href');
    if (fallbackHref) {
      Logger.info('The Firm submenu link is hidden; navigating directly to its destination href');
      await this.navigate(fallbackHref);
      return;
    }

    throw new Error('Unable to open The Firm page from header navigation');
  }
}
