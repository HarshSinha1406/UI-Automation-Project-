import { type Page } from '@playwright/test';
import { OverlayContent } from '../constants/framework.constants';
import { Logger } from './logger';

export class OverlayUtil {
  static async dismissBlackstoneOverlays(page: Page): Promise<void> {
    try {
      const cookieAcceptButton = page.getByRole('button', { name: OverlayContent.cookieAcceptButtonText });
      if (await cookieAcceptButton.isVisible().catch(() => false)) {
        Logger.info('Dismissing cookie banner');
        await cookieAcceptButton.click({ force: true });
      }
    } catch (error) {
      Logger.error('Failed to dismiss cookie banner', error);
    }

    try {
      const geoResidentButton = page.getByText(OverlayContent.geoResidentText, { exact: true });
      if (await geoResidentButton.isVisible().catch(() => false)) {
        Logger.info('Dismissing geo modal');
        await geoResidentButton.click({ force: true });
      }
    } catch (error) {
      Logger.error('Failed to dismiss geo modal', error);
    }
  }
}