import { expect, test } from '../fixtures/test-fixtures';
import { ScreenshotUtil } from '../utils/screenshot-util';
import { ScreenshotLabels, TestData } from '../constants/test-data.constants';
import { captureFailureOnMismatch, openHomePage } from './test-helpers';

test.afterEach(captureFailureOnMismatch);

test('TC_FTR_001 - Validate mandatory footer form fields show required field messages when submitted empty', async ({ page, footerPage }) => {
  // Arrange
  await openHomePage(page);

  // Scroll to the footer so the signup form is ready for validation.
  await footerPage.scrollToFooter();

  // Wait until the footer section is visible in the viewport.
  await footerPage.waitForFooterVisible();

  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.footer.tc001Scrolled);

  // Act
  await footerPage.clickFooterSubmitButton();
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc001Submitted);

  // Assert
  await expect(await footerPage.getValidationMessage('footerEmailInput')).not.toBe('');
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc001EmailValidated);

  // Validate the first name field shows a required-field message.
  await expect(await footerPage.getValidationMessage('footerFirstNameInput')).not.toBe('');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc001FirstNameValidated);

  // Validate the last name field shows a required-field message.
  await expect(await footerPage.getValidationMessage('footerLastNameInput')).not.toBe('');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc001LastNameValidated);
});

test('TC_FTR_002 - Validate the country field and consent checkbox in the footer signup form', async ({ page, footerPage }) => {
  // Arrange
  await openHomePage(page);

  // Scroll to the footer so the signup form is ready for validation.
  await footerPage.scrollToFooter();

  // Wait until the footer section is visible in the viewport.
  await footerPage.waitForFooterVisible();

  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.footer.tc002Scrolled);

  await footerPage.fillFooterForm(TestData.footerForm.email, TestData.footerForm.firstName, TestData.footerForm.lastName);
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002RequiredFilled);

  // Act
  await footerPage.clickFooterSubmitButton();
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002CountrySubmitted);

  // Assert
  await expect(await footerPage.getValidationMessage('countryDropdown')).not.toBe('');
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002CountryValidated);

  // Select the first available country option so the checkbox validation can be tested separately.
  const selectedCountry = await footerPage.selectFirstAvailableCountry();

  await ScreenshotUtil.captureAfterValidation(
    page,
    `${ScreenshotLabels.footer.tc002CountrySelectedPrefix}_${selectedCountry.replace(/\s+/g, '_').toLowerCase()}`,
  );

  // Submit the form again before checking the privacy consent checkbox.
  await footerPage.clickFooterSubmitButton();

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002CheckboxSubmitted);

  // Validate the consent checkbox shows a required state when left unchecked.
  await expect(await footerPage.getValidationMessage('footerConsentCheckbox')).not.toBe('');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002CheckboxValidated);

  // Check the consent checkbox so the reusable checkbox interaction is covered.
  await footerPage.checkConsentCheckbox();

  // Confirm the consent checkbox is selected after the action.
  await expect(await footerPage.isConsentCheckboxChecked()).toBeTruthy();

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc002CheckboxChecked);
});

test('TC_FTR_003 - Verify footer branding is visible and footer links resolve to the correct destinations', async ({ page, footerPage }) => {
  // Arrange
  await openHomePage(page);

  // Scroll to the footer so the branding and links are ready for validation.
  await footerPage.scrollToFooter();

  // Wait until the footer section is visible in the viewport.
  await footerPage.waitForFooterVisible();

  await ScreenshotUtil.captureBeforeAction(page, ScreenshotLabels.footer.tc003Scrolled);

  // Act
  await footerPage.waitForFooterBrandVisible();

  // Assert
  await expect(await footerPage.getFooterBrandText()).toContain('Blackstone');
  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc003BrandValidated);

  // Validate the privacy link resolves to a privacy destination.
  await expect((await footerPage.getFooterLinkHref('privacyPolicyLink')) ?? '').toContain('privacy');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc003PrivacyValidated);

  // Validate the legal or terms link resolves to a legal destination.
  await expect((await footerPage.getFooterLinkHref('legalLink')) ?? '').toContain('legal');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc003LegalValidated);

  // Validate the contact link resolves to the contact section or contact page.
  await expect((await footerPage.getFooterLinkHref('contactUsLink')) ?? '').toContain('contact');

  await ScreenshotUtil.captureAfterValidation(page, ScreenshotLabels.footer.tc003ContactValidated);
});
