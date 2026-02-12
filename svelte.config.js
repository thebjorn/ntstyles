import adapter from '@sveltejs/adapter-vercel';
import {sveltePreprocess} from 'svelte-preprocess'
import {mdsvex} from 'mdsvex'


const mdsvex_options = {
	extensions: ['.md', '.svx'],
	smartypants: {
		dashes: 'oldschool',
	},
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
		mdsvex(mdsvex_options)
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
