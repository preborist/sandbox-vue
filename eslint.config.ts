import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import { globalIgnores } from 'eslint/config'
import pluginOxlint from 'eslint-plugin-oxlint'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import pluginVue from 'eslint-plugin-vue'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  ...pluginOxlint.configs['flat/recommended'],

  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/exports': 'error', // Export sorting
      'simple-import-sort/imports': [
        'error',
        {
          // Custom groups for import order
          groups: [
            // 1. Packages `vue` and other libraries (node_modules)
            ['^vue', '^@?\\w'],
            // 2. Internal aliases (starting with @/)
            ['^@/'],
            // 3. Parent imports (../)
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            // 4. Same-folder imports (./)
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            // 5. Styles (.css, .scss)
            ['^.+\\.?(css|less|scss|sass|styl)$'],
            // 6. Types (import type ...)
            ['^\\u0000'],
          ],
        },
      ],
    },
  },
  skipFormatting,
)
