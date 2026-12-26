import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.STRLING_WEBSITE_PREVIEW_PORT ?? 4321);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Set STRLING_WEBSITE_PREVIEW_PORT to an available TCP port.');
}
const cert = process.env.STRLING_WEBSITE_PREVIEW_CERT;
const key = process.env.STRLING_WEBSITE_PREVIEW_KEY;
if (Boolean(cert) !== Boolean(key)) {
  throw new Error('Set both local preview TLS file paths.');
}
const tls = Boolean(cert && key);
const preview = `${tls ? 'https' : 'http'}://127.0.0.1:${port}`;
const live = process.env.STRLING_WEBSITE_LIVE === '1';
const extraBrowsers = process.env.STRLING_WEBSITE_EXTRA_BROWSERS === '1';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  ...(live ? { workers: 2, timeout: 75_000, expect: { timeout: 12_000 } } : {}),
  forbidOnly: true,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: live ? 'https://strling-lang.github.io' : preview,
    ignoreHTTPSErrors: !live && tls,
    trace: 'retain-on-failure',
  },
  webServer: live
    ? undefined
    : {
        // Use the foreground API so Playwright owns the preview's lifetime.
        command: `"${process.execPath}" tests/preview.mjs`,
        url: preview,
        ignoreHTTPSErrors: tls,
        reuseExistingServer: false,
        timeout: 120_000,
      },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'mobile-chromium',
      use: { ...devices['iPhone 13'], browserName: 'chromium' },
    },
    ...(extraBrowsers
      ? [
          { name: 'desktop-firefox', use: { ...devices['Desktop Firefox'] } },
          { name: 'desktop-webkit', use: { ...devices['Desktop Safari'] } },
          {
            name: 'mobile-webkit',
            use: { ...devices['iPhone 13'] },
          },
          {
            name: 'mobile-firefox',
            use: {
              ...devices['Desktop Firefox'],
              viewport: { width: 390, height: 844 },
            },
          },
        ]
      : []),
  ],
});
