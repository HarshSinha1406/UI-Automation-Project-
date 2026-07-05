import { type Page } from '@playwright/test';
import { expect, test } from '../fixtures/test-fixtures';
import { type HomePage } from '../pages/home-page';
import { type HeaderPage } from '../pages/header-page';
import { HeaderLocators } from '../locators/HeaderLocators';
import { ScreenshotUtil } from '../utils/screenshot-util';
import { ScreenshotLabels } from '../constants/test-data.constants';
import { FrameworkConstants, UrlPatterns } from '../constants/framework.constants';
import { captureFailureOnMismatch, openHomePage, returnToHomeViaLogo } from './test-helpers';

type BodyTestArgs = {
  homePage: HomePage;
  headerPage: HeaderPage;
  page: Page;
};

test.afterEach(captureFailureOnMismatch);

test('TC_BODY_001 - Verify the Learn More CTA in the About the Firm section opens The Firm page', async ({ page, homePage, headerPage }: BodyTestArgs) => {
  await openHomePage(page);
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc001Loaded);
  await homePage.scrollToLearnMoreButton();
  await homePage.waitForLearnMoreVisible();
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.body.tc001Scrolled);
  await homePage.clickLearnMore();
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc001Navigated);
  await expect(page).toHaveURL(UrlPatterns.theFirm);

  await returnToHomeViaLogo(page, headerPage);
  await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
});

test('TC_BODY_002 - Verify the Featured Stories section opens a story article from the homepage', async ({ page, homePage, headerPage }: BodyTestArgs) => {
  await openHomePage(page);
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc002Loaded);
  await homePage.scrollToFeaturedStory();
  await homePage.waitForFeaturedStoryVisible();
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.body.tc002Scrolled);
  await homePage.clickFeaturedStory();
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc002Navigated);
  await expect(page).toHaveURL(UrlPatterns.insightsArticle);

  await returnToHomeViaLogo(page, headerPage);
  await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
});

test('TC_BODY_003 - Verify the Private Wealth section opens the BREIT destination from the homepage', async ({ page, homePage, headerPage }: BodyTestArgs) => {
  await openHomePage(page);
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc003Loaded);
  await homePage.scrollToPrivateWealth();
  await homePage.waitForPrivateWealthVisible();
  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.body.tc003Scrolled);

  const popupPromise = page
    .waitForEvent('popup', { timeout: FrameworkConstants.defaultTimeouts.urlWait })
    .catch(() => null);

  await homePage.clickPrivateWealthBreitLink();
  const breitPage = await popupPromise;

  if (breitPage) {
    await breitPage.waitForLoadState('domcontentloaded');
    await ScreenshotUtil.captureAfterValidation(breitPage, ScreenshotLabels.body.tc003Navigated);
    await expect(breitPage).toHaveURL(UrlPatterns.breitDomain);
    await breitPage.close();
    return;
  }

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.body.tc003Navigated);
  await expect(page).toHaveURL(UrlPatterns.breitDomain);

  const isBlackstoneLogoVisible = await page
    .locator(HeaderLocators.logo)
    .first()
    .isVisible()
    .catch(() => false);

  if (isBlackstoneLogoVisible) {
    await returnToHomeViaLogo(page, headerPage);
    await expect(page).toHaveURL(UrlPatterns.blackstoneDomain);
  }
});
