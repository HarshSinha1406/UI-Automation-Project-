import { test as base, expect } from '@playwright/test';
import { FooterPage } from '../pages/footer-page';
import { HeaderPage } from '../pages/header-page';
import { HomePage } from '../pages/home-page';
import { SearchPage } from '../pages/search-page';

export type TestFixtures = {
  readonly footerPage: FooterPage;
  readonly headerPage: HeaderPage;
  readonly homePage: HomePage;
  readonly searchPage: SearchPage;
};

export const test = base.extend<TestFixtures>({
  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  footerPage: async ({ page }, use) => {
    await use(new FooterPage(page));
  },

  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },
});

export { expect };
