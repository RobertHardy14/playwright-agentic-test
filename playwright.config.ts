import { defineConfig } from '@playwright/test';

const proxyServer = process.env.TOOLSHOP_PROXY_SERVER;

export default defineConfig({
  testDir: './tests',
  testIgnore: ['**/demo/**'],
  workers: 1,
  reporter: 'list',
  use: {
    browserName: 'chromium',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    proxy: proxyServer ? { server: proxyServer } : undefined,
  },
  projects: [
    {
      name: 'standard',
      use: { baseURL: 'https://practicesoftwaretesting.com/' },
    },
    {
      name: 'with-bugs',
      use: { baseURL: 'https://with-bugs.practicesoftwaretesting.com/' },
    },
  ],
});
