import { type Page } from '@playwright/test';
import { type HeaderPage } from '../pages/header-page';
import { type SearchPage } from '../pages/search-page';
import { HeaderLocators } from '../locators/HeaderLocators';
import { SearchLocators } from '../locators/SearchLocators';
import { ScreenshotUtil } from '../utils/screenshot-util';
import { expect, test } from '../fixtures/test-fixtures';
import { FrameworkConstants, UrlPatterns } from '../constants/framework.constants';
import { ScreenshotLabels, TestData } from '../constants/test-data.constants';
import { captureFailureOnMismatch, openHomePage, returnToHomeViaLogo } from './test-helpers';

type HeaderTestArgs = {
  headerPage: HeaderPage;
  page: Page;
};

test.afterEach(captureFailureOnMismatch);

test('TC_HDR_001 - Verify the Blackstone logo is visible and returns to the homepage when clicked', async ({ page, headerPage }: HeaderTestArgs) => {
  await openHomePage(page);
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.header.tc001BeforeClick);
  await expect(page.locator(HeaderLocators.logo)).toBeVisible();
  await headerPage.clickHeaderLink('logo');
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.header.tc001AfterNav);
  await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
});

test('TC_HDR_002 - Verify the main navigation opens The Firm page from the header menu', async ({ page, headerPage }: HeaderTestArgs) => {
  await openHomePage(page);
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.header.tc002BeforeClick);
  await headerPage.openTheFirmPage();
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.header.tc002AfterNav);
  await expect(page).toHaveURL(UrlPatterns.theFirm);

  await returnToHomeViaLogo(page, headerPage);
  await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
});

test('TC_HDR_003 - Verify the header search opens search results for a keyword', async ({ page, headerPage, searchPage }: HeaderTestArgs & { searchPage: SearchPage }) => {
  await openHomePage(page);
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.header.tc003BeforeClick);
  await headerPage.clickHeaderLink('searchButton');
  await expect(page.locator(SearchLocators.searchInput)).toBeVisible();
  await searchPage.searchKeyword(TestData.searchKeyword);
  await page.waitForURL(UrlPatterns.search, { timeout: FrameworkConstants.defaultTimeouts.urlWait });
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.header.tc003AfterNav);
  const hasSearchUrl = UrlPatterns.search.test(page.url());
  const hasVisibleResultsContainer = await page.locator(SearchLocators.searchResultsContainer).first().isVisible();
  expect(hasSearchUrl || hasVisibleResultsContainer).toBeTruthy();

  await returnToHomeViaLogo(page, headerPage);
  await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
});
