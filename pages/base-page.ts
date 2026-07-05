import { type Locator, type Page } from '@playwright/test';
import { Logger } from '../utils/logger';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private async executeVoidAction(actionLabel: string, failureMessage: string, action: () => Promise<void>): Promise<void> {
    try {
      Logger.info(actionLabel);
      await action();
    } catch (error) {
      Logger.error(failureMessage, error);
      throw new Error(failureMessage, { cause: error });
    }
  }

  private async executeValueAction<T>(actionLabel: string, failureMessage: string, action: () => Promise<T>): Promise<T> {
    try {
      Logger.info(actionLabel);
      return await action();
    } catch (error) {
      Logger.error(failureMessage, error);
      throw new Error(failureMessage, { cause: error });
    }
  }

  async click(locator: Locator, elementName = 'element'): Promise<void> {
    await this.executeVoidAction(`Clicking ${elementName}`, `Unable to click ${elementName}`, async () => {
      await locator.click();
    });
  }

  async fill(locator: Locator, value: string, elementName = 'element'): Promise<void> {
    await this.executeVoidAction(`Filling ${elementName}`, `Unable to fill ${elementName}`, async () => {
      await locator.fill(value);
    });
  }

  async hover(locator: Locator, elementName = 'element'): Promise<void> {
    await this.executeVoidAction(`Hovering ${elementName}`, `Unable to hover ${elementName}`, async () => {
      await locator.hover();
    });
  }

  async scrollIntoView(locator: Locator, elementName = 'element'): Promise<void> {
    await this.executeVoidAction(`Scrolling ${elementName} into view`, `Unable to scroll ${elementName} into view`, async () => {
      await locator.scrollIntoViewIfNeeded();
    });
  }

  async waitForVisible(locator: Locator, elementName = 'element', timeout?: number): Promise<void> {
    await this.executeVoidAction(`Waiting for ${elementName} to be visible`, `Unable to wait for ${elementName} to be visible`, async () => {
      await locator.waitFor({ state: 'visible', timeout });
    });
  }

  async waitForHidden(locator: Locator, elementName = 'element', timeout?: number): Promise<void> {
    await this.executeVoidAction(`Waiting for ${elementName} to be hidden`, `Unable to wait for ${elementName} to be hidden`, async () => {
      await locator.waitFor({ state: 'hidden', timeout });
    });
  }

  async getText(locator: Locator, elementName = 'element'): Promise<string> {
    return await this.executeValueAction(`Getting text from ${elementName}`, `Unable to get text from ${elementName}`, async () => {
      return await locator.textContent().then((text) => text?.trim() ?? '');
    });
  }

  async isVisible(locator: Locator, elementName = 'element'): Promise<boolean> {
    return await this.executeValueAction(`Checking visibility of ${elementName}`, `Unable to check visibility of ${elementName}`, async () => {
      return await locator.isVisible();
    });
  }

  async takeScreenshot(fileName: string): Promise<void> {
    await this.executeVoidAction(`Taking screenshot: ${fileName}`, `Unable to take screenshot: ${fileName}`, async () => {
      await this.page.screenshot({ path: fileName, fullPage: true });
    });
  }

  async navigate(url: string): Promise<void> {
    await this.executeVoidAction(`Navigating to ${url}`, `Unable to navigate to ${url}`, async () => {
      await this.page.goto(url);
    });
  }

  async goBack(): Promise<void> {
    await this.executeVoidAction('Navigating back', 'Unable to navigate back', async () => {
      await this.page.goBack();
    });
  }

  async waitForPageLoad(timeout?: number): Promise<void> {
    await this.executeVoidAction('Waiting for page to finish loading', 'Unable to wait for page load', async () => {
      await this.page.waitForLoadState('load', { timeout });
    });
  }

  protected async getFirstVisible(locator: Locator): Promise<Locator> {
    const candidatesCount = await locator.count();

    for (let index = 0; index < candidatesCount; index += 1) {
      const candidate = locator.nth(index);
      if (await candidate.isVisible()) {
        return candidate;
      }
    }

    return locator.first();
  }
}
