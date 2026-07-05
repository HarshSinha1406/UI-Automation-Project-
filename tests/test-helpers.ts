import { type Page, type TestInfo } from '@playwright/test';
import { type HeaderPage } from '../pages/header-page';
import { OverlayUtil } from '../utils/overlay-util';
import { ScreenshotUtil } from '../utils/screenshot-util';

type FailureHookArgs = {
  page: Page;
};

export function getSafeScreenshotName(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

export async function captureFailureOnMismatch(
  { page }: FailureHookArgs,
  testInfo: TestInfo,
): Promise<void> {
  if (testInfo.status !== testInfo.expectedStatus) {
    await ScreenshotUtil.captureFailure(page, `failed_${getSafeScreenshotName(testInfo.title)}`);
  }
}

export async function openHomePage(page: Page): Promise<void> {
  await page.goto('/');
  await OverlayUtil.dismissBlackstoneOverlays(page);
}

export async function returnToHomeViaLogo(page: Page, headerPage: HeaderPage): Promise<void> {
  await OverlayUtil.dismissBlackstoneOverlays(page);
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await headerPage.clickHeaderLink('logo');
}
