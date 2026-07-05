import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page';
import { FooterLocators, type FooterLocatorKey } from '../locators/FooterLocators';

export class FooterPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async scrollToFooter(): Promise<void> {
    await this.scrollIntoView(this.page.locator(FooterLocators.signupSectionHeading), 'stay up-to-date section');
  }

  async waitForFooterVisible(): Promise<void> {
    await this.waitForVisible(this.page.locator(FooterLocators.signupSectionHeading), 'stay up-to-date section');
  }

  async waitForFooterBrandVisible(): Promise<void> {
    await this.waitForVisible(this.page.locator(FooterLocators.footerBrandText), 'footer branding');
  }

  async getFooterBrandText(): Promise<string> {
    return await this.getText(this.page.locator(FooterLocators.footerBrandText), 'footer branding');
  }

  private async getActiveLocator(locatorKey: FooterLocatorKey): Promise<Locator> {
    const locator = this.page.locator(FooterLocators[locatorKey]);
    return await this.getFirstVisible(locator);
  }

  async fillFooterForm(email: string, firstName: string, lastName: string, company?: string, jobTitle?: string): Promise<void> {
    await this.fill(await this.getActiveLocator('footerEmailInput'), email, 'footer email input');
    await this.fill(await this.getActiveLocator('footerFirstNameInput'), firstName, 'footer first name input');
    await this.fill(await this.getActiveLocator('footerLastNameInput'), lastName, 'footer last name input');

    if (company !== undefined) {
      await this.fill(await this.getActiveLocator('footerCompanyInput'), company, 'footer company input');
    }

    if (jobTitle !== undefined) {
      await this.fill(await this.getActiveLocator('footerJobTitleInput'), jobTitle, 'footer job title input');
    }
  }

  async clickFooterSubmitButton(): Promise<void> {
    const submitButton = await this.getActiveLocator('footerSubmitButton');
    await this.scrollIntoView(submitButton, 'footer submit button');
    await this.click(submitButton, 'footer submit button');
  }

  async selectCountry(countryName: string): Promise<void> {
    const countryDropdown = await this.getActiveLocator('countryDropdown');
    await countryDropdown.evaluate((element, label) => {
      const selectElement = element as HTMLSelectElement;
      const option = Array.from(selectElement.options).find((opt) => opt.textContent?.trim() === label);
      if (!option) {
        throw new Error(`Country option not found: ${label}`);
      }

      selectElement.value = option.value;
      selectElement.dispatchEvent(new Event('input', { bubbles: true }));
      selectElement.dispatchEvent(new Event('change', { bubbles: true }));
    }, countryName);
  }

  async selectFirstAvailableCountry(): Promise<string> {
    const countryDropdown = await this.getActiveLocator('countryDropdown');

    const countryOption = await countryDropdown.evaluate((element) => {
      const selectElement = element as HTMLSelectElement;
      const availableOption = Array.from(selectElement.options).find((option) => option.value.trim() !== '') ?? selectElement.options[0];

      return {
        value: availableOption?.value ?? '',
        label: availableOption?.textContent?.trim() ?? '',
      };
    });

    if (!countryOption.value) {
      throw new Error('Unable to locate a selectable country option');
    }

    await countryDropdown.evaluate((element, value) => {
      const selectElement = element as HTMLSelectElement;
      selectElement.value = value;
      selectElement.dispatchEvent(new Event('input', { bubbles: true }));
      selectElement.dispatchEvent(new Event('change', { bubbles: true }));
    }, countryOption.value);

    return countryOption.label;
  }

  async checkConsentCheckbox(): Promise<void> {
    await this.page.locator(FooterLocators.footerConsentCheckbox).check();
  }

  async isConsentCheckboxChecked(): Promise<boolean> {
    return await this.page.locator(FooterLocators.footerConsentCheckbox).isChecked();
  }

  async getValidationMessage(locatorKey: FooterLocatorKey): Promise<string> {
    return await (await this.getActiveLocator(locatorKey)).evaluate((element) => {
      const inputElement = element as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      return inputElement.validationMessage ?? '';
    });
  }

  async getFieldValue(locatorKey: FooterLocatorKey): Promise<string> {
    return await (await this.getActiveLocator(locatorKey)).inputValue();
  }

  async getFooterLinkHref(linkName: 'privacyPolicyLink' | 'legalLink' | 'termsOfUseLink' | 'contactUsLink'): Promise<string | null> {
    return await this.page.locator(FooterLocators[linkName]).getAttribute('href');
  }

  async clickFooterLink(linkName: 'privacyPolicyLink' | 'legalLink' | 'termsOfUseLink' | 'contactUsLink'): Promise<void> {
    await this.click(this.page.locator(FooterLocators[linkName]), `footer link ${linkName}`);
  }
}
