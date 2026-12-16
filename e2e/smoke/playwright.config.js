const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  timeout: 30000,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4201',
    channel: 'chrome',
    launchOptions: { executablePath: process.env.CHROME_BIN || undefined },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 5'] } }
  ],
  webServer: {
    command: 'npm run ng -- serve --host 127.0.0.1 --port 4201',
    url: 'http://127.0.0.1:4201',
    timeout: process.env.CI ? 600000 : 120000,
    reuseExistingServer: false
  }
});