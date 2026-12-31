import { defineConfig } from '@playwright/test'
import { existsSync } from 'node:fs'
export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL: 'http://127.0.0.1:5197',
    channel: existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
      ? 'msedge'
      : undefined,
  },
  webServer: {
    command: 'pnpm dev --host 127.0.0.1 --port 5197 --strictPort',
    url: 'http://127.0.0.1:5197',
    reuseExistingServer: true,
  },
})
