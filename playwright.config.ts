import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 120000,

  use: {
    ignoreHTTPSErrors: true,
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'output/playwright-report.json' }]
  ],
});