export const FrameworkConstants = {
  defaultBaseUrl: 'https://www.blackstone.com',
  browserProjectName: 'chromium',
  ciWorkerCount: 1,
  defaultTimeouts: {
    action: 0,
    assertion: 10000,
    test: 90000,
    urlWait: 30000,
  },
  defaultRetries: 2,
} as const;

export const UrlPatterns = {
  blackstoneDomain: /blackstone\.com/i,
  theFirm: /\/the-firm\/?/i,
  insightsArticle: /\/insights\/article\//i,
  search: /search|\?s=|\?q=/i,
  breitDomain: /breit\.com/i,
} as const;

export const SiteUrls = {
  home: 'https://www.blackstone.com/',
  theFirm: 'https://www.blackstone.com/the-firm/',
  featuredStory: 'https://www.blackstone.com/insights/article/market-views-the-year-of-the-ipo/',
  legal: 'https://www.blackstone.com/legal/',
  privacy: 'https://www.blackstone.com/privacy/',
} as const;

export const Paths = {
  testsDir: './tests',
  resultsDir: './test-results',
  screenshotsDir: 'screenshots',
} as const;

export const OverlayContent = {
  cookieAcceptButtonText: /I Understand/i,
  geoResidentText: 'I am a United States Resident',
} as const;

export const EnvKeys = {
  actionTimeout: 'ACTION_TIMEOUT',
  baseUrl: 'BASE_URL',
  expectTimeout: 'EXPECT_TIMEOUT',
  retries: 'RETRIES',
  testTimeout: 'TEST_TIMEOUT',
} as const;
