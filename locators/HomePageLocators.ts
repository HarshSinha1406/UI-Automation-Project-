import { SiteUrls } from '../constants/framework.constants';

export const HomePageLocators = {
  learnMoreButton: `//a[@href='${SiteUrls.theFirm}' and normalize-space(.)='Learn More']`,
  featuredStoryLink: `//a[@href='${SiteUrls.featuredStory}']`,
  privateWealthBreitLink: "//a[contains(@href,'breit.com') and contains(@class,'bx-singular-link_frontend')]",
} as const;

export type HomePageLocatorKey = keyof typeof HomePageLocators;
