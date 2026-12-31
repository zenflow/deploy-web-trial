import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'deploy-web-trial',
    compatibilityDate: '2026-12-31',
  },
})
