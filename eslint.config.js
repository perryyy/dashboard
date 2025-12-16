import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default tseslint.config(
  js.configs.recommended,

  ...tseslint.configs.recommended,

  {
    ...reactPlugin.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  reactPlugin.configs.flat['jsx-runtime'],
  reactHooksPlugin.configs.recommended,

  prettierRecommended,

  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
      'react/prop-types': 'off',
    },
  },

  {
    ignores: ['dist/', 'node_modules/', '*.js'],
  }
);
