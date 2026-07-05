import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { type Page } from '@playwright/test';
import { DateUtil } from './date-util';
import { Logger } from './logger';

export class ScreenshotUtil {
  private static readonly screenshotsRoot = resolve(process.cwd(), 'screenshots');
  private static readonly passedDirectory = resolve(ScreenshotUtil.screenshotsRoot, 'passed');
  private static readonly failedDirectory = resolve(ScreenshotUtil.screenshotsRoot, 'failed');

  private static prepareDirectories(): void {
    mkdirSync(ScreenshotUtil.passedDirectory, { recursive: true });
    mkdirSync(ScreenshotUtil.failedDirectory, { recursive: true });
  }

  private static createFilePath(folder: 'passed' | 'failed', screenshotName: string): string {
    ScreenshotUtil.prepareDirectories();

    const targetDirectory = folder === 'passed' ? ScreenshotUtil.passedDirectory : ScreenshotUtil.failedDirectory;
    const fileName = `${screenshotName}_${DateUtil.getCurrentTimestamp()}.png`;

    return resolve(targetDirectory, fileName);
  }

  static async captureBeforeAction(page: Page, screenshotName: string): Promise<string> {
    return await ScreenshotUtil.takeScreenshot(page, screenshotName, 'passed');
  }

  static async captureAfterValidation(page: Page, screenshotName: string): Promise<string> {
    return await ScreenshotUtil.takeScreenshot(page, screenshotName, 'passed');
  }

  static async captureFailure(page: Page, screenshotName: string): Promise<string> {
    return await ScreenshotUtil.takeScreenshot(page, screenshotName, 'failed');
  }

  static async takeScreenshot(
    page: Page,
    screenshotName = 'screenshot',
    folder: 'passed' | 'failed' = 'passed',
  ): Promise<string> {
    const filePath = ScreenshotUtil.createFilePath(folder, screenshotName);

    try {
      Logger.info(`Saving screenshot to ${filePath}`);
      await page.screenshot({ path: filePath, fullPage: false });
      return filePath;
    } catch (error) {
      Logger.error(`Failed to save screenshot to ${filePath}`, error);
      throw new Error(`Unable to save screenshot to ${filePath}`);
    }
  }
}
