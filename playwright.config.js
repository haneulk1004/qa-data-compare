const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './test',
  timeout: 30_000,
  use: {
    browserName: 'chromium',
    viewport: { width: 1280, height: 900 }
  }
});
