import { type Page } from '@playwright/test';
import { BasePage } from './base-page';
import { HomePageLocators } from '../locators/HomePageLocators';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async waitForLearnMoreVisible(): Promise<void> {
    await this.waitForVisible(this.page.locator(HomePageLocators.learnMoreButton), 'Learn More button');
  }

  async scrollToLearnMoreButton(): Promise<void> {
    await this.scrollIntoView(this.page.locator(HomePageLocators.learnMoreButton), 'Learn More button');
  }

  async clickLearnMore(): Promise<void> {
    await this.click(this.page.locator(HomePageLocators.learnMoreButton), 'Learn More button');
  }

  async waitForFeaturedStoryVisible(): Promise<void> {
    await this.waitForVisible(this.page.locator(HomePageLocators.featuredStoryLink), 'featured story link');
  }

  async scrollToFeaturedStory(): Promise<void> {
    await this.scrollIntoView(this.page.locator(HomePageLocators.featuredStoryLink), 'featured story link');
  }

  async scrollToPrivateWealth(): Promise<void> {
    await this.scrollIntoView(this.page.locator(HomePageLocators.privateWealthBreitLink), 'Private Wealth section');
  }

  async waitForPrivateWealthVisible(): Promise<void> {
    await this.waitForVisible(this.page.locator(HomePageLocators.privateWealthBreitLink), 'Private Wealth section');
  }

  async clickPrivateWealthBreitLink(): Promise<void> {
    const breitLinks = this.page.locator(HomePageLocators.privateWealthBreitLink);
    const activeBreitLink = await this.getFirstVisible(breitLinks);
    await this.click(activeBreitLink, 'BREIT link');
  }

  async clickFeaturedStory(): Promise<void> {
    await this.click(this.page.locator(HomePageLocators.featuredStoryLink), 'featured story link');
  }
}
