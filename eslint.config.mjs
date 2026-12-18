import { fixupConfigRules } from '@eslint/compat'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypeScript from 'eslint-config-next/typescript'

export default defineConfig([
  ...fixupConfigRules([...nextVitals, ...nextTypeScript]),
  // These Node CommonJS smoke tests load Playwright via CI's isolated NODE_PATH.
  {
    files: ['scripts/check-*.cjs'],
    rules: { '@typescript-eslint/no-require-imports': ['error', { allow: ['^node:', '^playwright$'] }] },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
