import js from '@eslint/js'
import react from 'eslint-plugin-react'
import globals from 'globals'

export default [
  { ignores: ['build/'] },
  js.configs.recommended,
  { ...react.configs.flat.recommended, files: ['src/**/*.{js,jsx}'], settings: { react: { version: 'detect' } } },
  { files: ['src/**/*.{js,jsx}'], languageOptions: { globals: globals.browser }, rules: { 'react/prop-types': 'off' } },
  { files: ['src/**/*.test.jsx'], languageOptions: { globals: globals.vitest } },
  { files: ['*.js'], languageOptions: { globals: globals.node } },
]
