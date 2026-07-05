# UI Automation Framework - Playwright + TypeScript

## Project Overview
This repository contains a production-oriented UI automation framework built with Playwright and TypeScript.

It is designed to validate critical user journeys using a Page Object Model (POM), reusable fixtures, centralized locators, and consistent reporting artifacts for both local and CI execution.

### Key goals
- Maintainable and scalable test code
- Clear separation of concerns (tests, pages, locators, utilities)
- Stable execution with retries, traces, screenshots, and videos
- CI-ready workflow with artifact publishing

## Architecture
The framework follows layered test automation architecture:

- Tests layer
  - Holds business-oriented test scenarios and assertions
- Page Objects layer
  - Encapsulates reusable UI interactions and page flows
- Locators layer
  - Centralizes selectors for easier maintenance
- Fixtures layer
  - Provides shared setup and typed dependency injection for tests
- Utilities layer
  - Offers cross-cutting helpers (logging, screenshots, waits, overlays, random data)
- Configuration layer
  - Controls environment, retries, timeouts, workers, reporter, and artifacts

## Folder Structure
```text
.
|-- .github/
|   `-- workflows/
|       `-- playwright.yml
|-- constants/
|   |-- framework.constants.ts
|   `-- test-data.constants.ts
|-- fixtures/
|   `-- test-fixtures.ts
|-- locators/
|   |-- FooterLocators.ts
|   |-- HeaderLocators.ts
|   |-- HomePageLocators.ts
|   `-- SearchLocators.ts
|-- pages/
|   |-- base-page.ts
|   |-- footer-page.ts
|   |-- header-page.ts
|   |-- home-page.ts
|   `-- search-page.ts
|-- tests/
|   |-- body.spec.ts
|   |-- footer.spec.ts
|   `-- header.spec.ts
|-- utils/
|   |-- date-util.ts
|   |-- logger.ts
|   |-- overlay-util.ts
|   |-- random-data-util.ts
|   |-- screenshot-util.ts
|-- playwright.config.ts
|-- package.json
|-- package-lock.json
|-- tsconfig.json
|-- screenshots/
|-- test-results/
`-- playwright-report/
```

## Installation
### Prerequisites
- Node.js 20+
- npm 9+

### Setup
```bash
npm ci
npx playwright install --with-deps
```

## Run Commands
### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Open HTML report
```bash
npm run test:report
```

### Run strict TypeScript checks
```bash
npm run typecheck
```

### Run a single spec file
```bash
npx playwright test tests/header.spec.ts
```

### Run serially for local debugging
```bash
npx playwright test --workers=1
```

## Reports
The framework generates multiple evidence artifacts:

- HTML report
  - Path: playwright-report/
  - Open with: npm run test:report
- Raw execution artifacts
  - Path: test-results/
  - Includes trace archives and per-test outputs
- Screenshot evidence
  - Path: screenshots/
  - Custom pass/fail screenshots are captured by utility helpers
- Automatic Playwright media
  - Screenshot: only on failure
  - Video: retained on failure
  - Trace: captured on first retry

## Debugging
### Recommended local debug workflow
1. Run a single spec with one worker
2. Inspect failure screenshot and trace
3. Re-run only failing test after locator/page updates

Useful commands:
```bash
npx playwright test tests/footer.spec.ts --workers=1
npx playwright show-trace test-results/<path-to-trace>.zip
npm run test:report
```

### Common runtime diagnostics
- Check overlay handling first (cookie or geo modals)
- Confirm locator uniqueness and visibility
- Validate behavior differences between desktop navigation and mobile/menu states
- Review timeout and retry settings for unstable dynamic components

## Framework Design
### Design principles
- Assertions stay in test specs
- Page objects contain actions, not business expectations
- Locators are defined in dedicated locator files
- Base page methods standardize click/fill/wait/scroll and logging
- Utilities handle non-functional concerns (screenshots, overlays, waits, random data)

### Configuration strategy
The test runtime is environment-driven through Playwright config and environment variables.

Current defaults:
- BASE_URL: https://www.blackstone.com
- TEST_TIMEOUT: 90000
- EXPECT_TIMEOUT: 10000
- ACTION_TIMEOUT: 0
- RETRIES: 2

Create a local .env file when needed:
```env
BASE_URL=https://www.blackstone.com
TEST_TIMEOUT=90000
EXPECT_TIMEOUT=10000
ACTION_TIMEOUT=0
RETRIES=2
```

## CI/CD
GitHub Actions workflow is configured in .github/workflows/playwright.yml.

### Pipeline behavior
- Triggered on push and pull_request to main/master
- Supports manual dispatch
- Uses ubuntu-latest and Node.js 20
- Executes:
  1. npm ci
  2. npx playwright install --with-deps
  3. npx playwright test
- Uploads artifacts (always):
  - playwright-report/
  - screenshots/
  - test-results/**/trace.zip

## Best Practices
- Keep selectors resilient and business-readable
- Prefer visible-element strategies when duplicate DOM nodes exist
- Isolate flaky flows by running one spec with one worker
- Use retries for transient failures, not as a substitute for poor locators
- Keep page object methods small and composable
- Capture before/after screenshots for critical workflow steps
- Store environment-specific values outside test code

## Troubleshooting
### Issue: Element found but not clickable
Possible causes:
- Overlay interception
- Hidden duplicate node
- Wrong responsive/state variant

Actions:
- Dismiss overlays before interaction
- Choose the visible matching element
- Confirm if menu/submenu requires hover, click, or fallback navigation

### Issue: Strict mode locator violations
Possible causes:
- Duplicate IDs/components in DOM

Actions:
- Use specific locator scope
- Select visible instance
- Avoid broad XPath patterns

### Issue: Timeout on dynamic sections
Possible causes:
- Delayed rendering
- Async content

Actions:
- Wait for stable visible state before action
- Use targeted waits rather than global sleep
- Increase timeout only when justified by product behavior

### Issue: External destination opens new tab
Actions:
- Use popup event handling and validate popup URL
- Do not assume same-tab navigation

## Future Enhancements
- Add data-driven scenario support from JSON/CSV
- Add API state setup for faster deterministic test preconditions
- Introduce tag-based test selection for smoke/regression packs
- Add multi-browser projects (Firefox/WebKit) for broader coverage
- Publish JUnit report output for enterprise test dashboards
- Add pre-commit quality gates (lint + type checks + targeted test set)
- Introduce flaky-test quarantine workflow with auto-notification

---
For ongoing maintenance, treat locators and page methods as framework APIs: keep them stable, explicit, and backward compatible whenever possible.
