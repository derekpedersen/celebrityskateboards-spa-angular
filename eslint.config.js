const { defineConfig } = require('eslint/config');
const angular = require('angular-eslint');

module.exports = defineConfig([
  { ignores: ['projects/**/*'] },
  {
    files: ['**/*.ts'],
    extends: [angular.configs.tsRecommended],
    languageOptions: {
      parserOptions: {
        project: ['tsconfig.json'],
        createDefaultProgram: true
      }
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/prefer-standalone': 'off',
      '@angular-eslint/prefer-inject': 'off',
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@angular-eslint/component-selector': ['error', {
        prefix: 'app',
        style: 'kebab-case',
        type: 'element'
      }],
      '@angular-eslint/directive-selector': ['error', {
        prefix: 'app',
        style: 'camelCase',
        type: 'attribute'
      }]
    }
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended]
  }
]);