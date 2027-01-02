import js from '@eslint/js'
import react from 'eslint-plugin-react'
import globals from 'globals'
import { createRequire } from 'node:module'

// eslint-plugin-react's version: 'detect' calls context.getFilename(), which ESLint 10 removed,
// so read the installed React version ourselves.
const reactVersion = createRequire(import.meta.url)('react/package.json').version

export default [
  { ignores: ['build/'] },
  js.configs.recommended,
  { ...react.configs.flat.recommended, files: ['src/**/*.{js,jsx}'], settings: { react: { version: reactVersion } } },
  { files: ['src/**/*.{js,jsx}'], languageOptions: { globals: globals.browser }, rules: { 'react/prop-types': 'off' } },
  { files: ['src/**/*.test.jsx'], languageOptions: { globals: globals.vitest } },
  { files: ['*.js'], languageOptions: { globals: globals.node } },
]
