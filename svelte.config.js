import adapter from '@sveltejs/adapter-vercel';
import {sveltePreprocess} from 'svelte-preprocess'
import {mdsvex} from 'mdsvex'


const mdsvex_options = {
	extensions: ['.md', '.svx'],
	smartypants: {
		dashes: 'oldschool',
	},
}

/** Replace deprecated `<script context="module">` with `<script module>` in mdsvex output */
const fix_mdsvex_module_script = {
	markup: ({ content, filename }) => {
		if (filename?.endsWith('.svx') || filename?.endsWith('.md')) {
			const fixed = content.replace('<script context="module">', '<script module>')
			if (fixed !== content) {
				return { code: fixed }
			}
		}
	}
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md', '.svx'],
	kit: {
		adapter: adapter({
			runtime: 'nodejs22.x',
		}),
		alias: {
			$css: './src/scss',
			$routes: './src/routes',
		},
	},
	env: {
		dir: '.'
	},
	preprocess: [
		sveltePreprocess({scss: true}),
		mdsvex(mdsvex_options),
		fix_mdsvex_module_script,
	],
	vitePlugin: {
		inspector: {
			enabled: true,
			toggleButton: true,
			toggleButtonPosition: 'bottom-left',
			toggleButtonTheme: 'light',
			toggleButtonSize: 'small',
			toggleButtonIcon: '🔍',
			toggleButtonLabel: 'Toggle Inspector',
		}
	}
};

export default config;
