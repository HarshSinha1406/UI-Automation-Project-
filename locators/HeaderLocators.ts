import { SiteUrls } from '../constants/framework.constants';

export const HeaderLocators = {
  logo: `//header//a[contains(@class,'site-header__logo') and @href='${SiteUrls.home}']`,
  searchButton: "//header//a[contains(@class,'primary-nav__search-link') or @aria-label='Search' or contains(@href,'/search')]",
  theFirmLink: "//header//a[contains(@class,'primary-nav__list-item-link') and normalize-space(.)='The Firm']",
  theFirmOverviewLink: "//header//a[contains(@class,'primary-nav__list-lvl-3-link') and normalize-space(.)='Overview' and contains(@href,'/the-firm/')]",
} as const;

export type HeaderLocatorKey = keyof typeof HeaderLocators;
