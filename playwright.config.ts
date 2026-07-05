import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { EnvKeys, FrameworkConstants, Paths } from './constants/framework.constants';

function parseNumberEnv(envValue: string | undefined, fallbackValue: number): number {
  if (!envValue) {
    return fallbackValue;
  }

  const parsedNumber = Number(envValue);
  return Number.isFinite(parsedNumber) ? parsedNumber : fallbackValue;
}

const baseURL = process.env[EnvKeys.baseUrl] ?? FrameworkConstants.defaultBaseUrl;
const testTimeout = parseNumberEnv(process.env[EnvKeys.testTimeout], FrameworkConstants.defaultTimeouts.test);
const expectTimeout = parseNumberEnv(process.env[EnvKeys.expectTimeout], FrameworkConstants.defaultTimeouts.assertion);
const actionTimeout = parseNumberEnv(process.env[EnvKeys.actionTimeout], FrameworkConstants.defaultTimeouts.action);
const retries = parseNumberEnv(process.env[EnvKeys.retries], FrameworkConstants.defaultRetries);
const workers = process.env.CI ? FrameworkConstants.ciWorkerCount : undefined;

export default defineConfig({
  // Use a single, configurable base URL so tests stay portable across environments.
  use: {
    // Resolve relative navigation and assertions against the configured application URL.
    baseURL,

    // Capture a screenshot automatically when a test fails.
    screenshot: 'only-on-failure',

    // Record video only for failed tests to reduce storage and keep runs efficient.
    video: 'retain-on-failure',

    // Collect a trace for the first retry to make intermittent failures easier to debug.
    trace: 'on-first-retry',

    // Apply a default timeout for Playwright actions that can be overridden from .env.
    actionTimeout,
  },

  // Apply a default timeout for expect assertions that can be overridden from .env.
  expect: {
    timeout: expectTimeout,
  },

  // Run tests in parallel by default to keep execution fast on local machines.
  fullyParallel: true,

  // Allow a few retries so flaky failures can be surfaced with trace and video artifacts.
  retries,

  // Keep failures readable while still enforcing a configurable upper limit.
  timeout: testTimeout,

  // Use a dedicated HTML report for easy review after local or CI execution.
  reporter: [
    ['html', { open: 'never' }],
  ],

  // Use Chromium as the default browser for this framework.
  projects: [
    {
      name: FrameworkConstants.browserProjectName,
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

  // Keep the test discovery scoped to the tests folder for a clean framework layout.
  testDir: Paths.testsDir,

  // Store execution artifacts in a predictable location.
  outputDir: Paths.resultsDir,
  workers,
});
