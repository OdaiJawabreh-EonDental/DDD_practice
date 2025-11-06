// @ts-check
import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
	eslintConfigPrettier,
	eslintPluginPrettierRecommended,
	eslint.configs.recommended,
	...tseslint.configs.recommendedTypeChecked,
	globalIgnores(['dist/*', 'node_modules/*']),
	{
		languageOptions: {
			globals: {
				...globals.node,
				...globals.jest,
			},
			sourceType: 'commonjs',
			parserOptions: {
				projectService: {
					allowDefaultProject: ['jest.config.js', 'eslint.config.mjs', '.config/kysely.config.ts'],
				},
				tsconfigRootDir: import.meta.dirname,
			},
		},
	},
	{
		rules: {
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-floating-promises': 'warn',
			'@typescript-eslint/no-unsafe-argument': 'warn',
			'padding-line-between-statements': [
				'error',
				{
					blankLine: 'always',
					prev: '*',
					next: ['if', 'for', 'while', 'do', 'function', 'class', 'switch', 'try', 'return'],
				},
				{
					blankLine: 'always',
					prev: ['if', 'for', 'while', 'do', 'function', 'class', 'switch', 'try'],
					next: '*',
				},
			],
		},
	},
);
