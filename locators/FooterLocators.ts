import { SiteUrls } from '../constants/framework.constants';

export const FooterLocators = {
  footerBrandText: "//footer//p[contains(@class,'site-footer__copyright') and contains(normalize-space(.),'Blackstone Inc.')]",
  privacyPolicyLink: `//footer//a[@href='${SiteUrls.privacy}']`,
  legalLink: "//footer//a[@href='/legal/']",
  termsOfUseLink: `//footer//a[@href='/legal/' or @href='${SiteUrls.legal}']`,
  contactUsLink: "//footer//a[@href='#contact-us']",
  footerEmailInput: "//input[@id='stay-up-to-date-email']",
  footerFirstNameInput: "//input[@id='stay-up-to-date-first_name']",
  footerLastNameInput: "//input[@id='stay-up-to-date-last_name']",
  footerCompanyInput: "//input[@id='stay-up-to-date-company']",
  footerJobTitleInput: "//input[@id='stay-up-to-date-job_title']",
  countryDropdown: "//select[@id='stay-up-to-date-country']",
  footerConsentCheckbox: "//input[@id='stay-up-to-date-privacy']",
  footerSubmitButton: "//button[contains(@class,'bx-email-capture__submit-button-OnClick') and normalize-space(.)='Submit']",
  signupSectionHeading: "//h2[contains(translate(normalize-space(.),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'stay up-to-date')]",
} as const;

export type FooterLocatorKey = keyof typeof FooterLocators;
