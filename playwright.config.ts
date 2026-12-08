import { defineConfig } from '@playwright/test';

const python = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python';
const apiPort = Number(process.env.HKUS_E2E_API_PORT ?? '18740');
process.env.HKUS_E2E_API_PORT = String(apiPort);
const launchOptions = process.platform === 'darwin'
  ? { executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }
  : {};

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: 'list',
  timeout: 45_000,
  use: {
    baseURL: 'http://127.0.0.1:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions,
  },
  webServer: [
    {
      command: `${python} ops/e2e_server.py`,
      url: `http://127.0.0.1:${apiPort}/api/health`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: { HKUS_E2E_API_PORT: String(apiPort) },
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
      url: 'http://127.0.0.1:5173',
      reuseExistingServer: false,
      timeout: 60_000,
      env: { HKUS_E2E_API_PORT: String(apiPort) },
    },
  ],
});
