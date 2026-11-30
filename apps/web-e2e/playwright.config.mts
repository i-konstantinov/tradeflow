import { defineConfig, devices } from '@playwright/test';
import { nxE2EPreset } from '@nx/playwright/preset';
import { getReadyUrl, workspaceRoot } from '@nx/devkit';

const isCI = !!process.env['CI'];
// getReadyUrl moves the address to the port the dev server task reported.
const baseURL = process.env['BASE_URL'] || getReadyUrl('http://localhost:4200');

/**
 * Full-stack smoke tests: Playwright starts BOTH the FastAPI backend and the Angular dev
 * server (which proxies /health and /api to the backend), then drives a real browser.
 *
 * Only Chromium is enabled for now to keep local runs light on an 8 GB machine.
 * Firefox/WebKit can be added in the CI phase.
 *
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  ...nxE2EPreset(import.meta.dirname, { testDir: './src' }),
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: [
    {
      command: 'npx nx run api:serve',
      url: 'http://127.0.0.1:8000/health/live',
      reuseExistingServer: !isCI,
      cwd: workspaceRoot,
    },
    {
      command: 'npx nx run web:serve',
      url: getReadyUrl('http://localhost:4200'),
      reuseExistingServer: !isCI,
      cwd: workspaceRoot,
    },
  ],
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
