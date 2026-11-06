import { defineConfig, devices } from '@playwright/test'
import { e2eEnv } from './e2e/config/env'

export default defineConfig({
  testDir: './e2e/tests',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: e2eEnv.baseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: `npm run dev -- --port ${new URL(e2eEnv.baseUrl).port} --strictPort`,
    url: e2eEnv.baseUrl,
    reuseExistingServer: !process.env.CI,
    env: {
      VITE_USE_MOCKS: 'false',
      VITE_API_URL: e2eEnv.apiUrl,
    },
  },
})
