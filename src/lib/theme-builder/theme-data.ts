import type { ThemeConfig } from './types';
import { colors, color_names, gray_color_names, dark_color_names, light_color_names } from '$lib/radix-colors/light-colors';

// Re-export color data for use in components
export { colors, color_names, gray_color_names, dark_color_names, light_color_names };

/** All Radix color names (31 total) */
export const all_color_names = color_names;

/** Just the gray-family colors for neutral selection */
export const neutral_color_names = gray_color_names;

/** All chromatic colors (for primary/secondary/tertiary selection) */
export const chromatic_color_names = [...dark_color_names, ...light_color_names];

// ---------------------------------------------------------------------------
// Custom palette registry
// ---------------------------------------------------------------------------

/** Mutable store for user-generated custom palettes */
const custom_palettes: Record<string, Record<string, string>> = {};

/** Track registered custom palette names in insertion order */
let custom_palette_order: string[] = [];

/** Register a custom 12-step palette by name.
 *  `steps` must be an array of exactly 12 hex strings. */
export function register_custom_palette(name: string, steps: string[]): void {
	if (steps.length !== 12) return;
	const data: Record<string, string> = {};
	for (let i = 0; i < 12; i++) {
		data[`${name}${i + 1}`] = steps[i];
	}
	custom_palettes[name] = data;
	// Also inject into the main colors object so CSS generator can resolve it
	(colors as Record<string, unknown>)[name] = data;
	if (!custom_palette_order.includes(name)) {
		custom_palette_order.push(name);
	}
}

/** Remove a custom palette */
export function remove_custom_palette(name: string): void {
	delete custom_palettes[name];
	delete (colors as Record<string, unknown>)[name];
	custom_palette_order = custom_palette_order.filter((n) => n !== name);
}

/** Get ordered list of custom palette names */
export function get_custom_palette_names(): string[] {
	return [...custom_palette_order];
}

/** Check if a color name is a custom palette */
export function is_custom_palette(name: string): boolean {
	return name in custom_palettes;
}

// ---------------------------------------------------------------------------
// Color accessors (check custom palettes first, then built-in)
// ---------------------------------------------------------------------------

/** Get hex value for step 9 (solid) of a color — used for swatches */
export function get_swatch_color(color_name: string): string {
	// Check custom palettes first
	const custom = custom_palettes[color_name];
	if (custom) {
		return custom[`${color_name}9`] ?? '#888888';
	}
	const color_data = colors[color_name];
	if (!color_data) return '#888888';
	const key = `${color_name}9`;
	return (color_data as Record<string, string>)[key] ?? '#888888';
}

/** Get all 12 hex values for a color */
export function get_color_steps(color_name: string): string[] {
	// Check custom palettes first
	const custom = custom_palettes[color_name];
	if (custom) {
		return Array.from({ length: 12 }, (_, i) => custom[`${color_name}${i + 1}`] ?? '#888888');
	}
	const color_data = colors[color_name];
	if (!color_data) return Array(12).fill('#888888');
	return Array.from({ length: 12 }, (_, i) => {
		const key = `${color_name}${i + 1}`;
		return (color_data as Record<string, string>)[key] ?? '#888888';
	});
}

/** Font families matching atoms/_fonts.scss $font-families map */
export const font_families: Record<string, string> = {
	'sans': 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif',
	'serif': 'ui-serif, serif',
	'mono': 'Dank Mono, Operator Mono, Inconsolata, Fira Mono, ui-monospace, SF Mono, Monaco, Droid Sans Mono, Source Code Pro, monospace',
	'axiforma': 'Axiforma',
	'ubuntu': 'cursive',
	'georgia': "Georgia, 'Times New Roman', Times, serif",
	'kalnia-glaze': 'Kalnia Glaze, serif',
	'titillium': 'Titillium Web, sans-serif',
	'lexend': 'Lexend, sans-serif',
};

/** Typographic scales matching atoms/_fonts.scss */
export const typographic_scales: Record<string, number> = {
	'Minor Second (1.067)': 1.067,
	'Major Second (1.125)': 1.125,
	'Minor Third (1.2)': 1.2,
	'Major Third (1.25)': 1.25,
	'Perfect Fourth (1.333)': 1.333,
	'Augmented Fourth (1.414)': 1.414,
	'Perfect Fifth (1.5)': 1.5,
};

/** Existing theme presets (matching themes in ThemeSelector.svelte) */
export const theme_presets: Record<string, ThemeConfig> = {
	blue: make_preset('Blue', {
		theme_color: 'blue', neutral_color: 'slate',
		primary_color: 'blue', secondary_color: 'grass', tertiary_color: 'crimson',
		heading: 'blue-11', border_color: 'blue-7',
		headings_font: 'titillium', headings_scale: 1.25,
	}),
	doctheme: make_preset('Doctheme', {
		theme_color: 'iris', neutral_color: 'slate',
		primary_color: 'iris', secondary_color: 'grass', tertiary_color: 'crimson',
		heading: 'slate-12', border_color: 'blue-7',
		text_font: 'lexend', text_weight: 300, text_line_height: 1.6,
		headings_font: 'lexend', headings_weight: 400, headings_scale: 1.2,
	}),
	survey: make_preset('Survey', {
		theme_color: 'indigo', neutral_color: 'slate',
		primary_color: 'indigo', secondary_color: 'sky', tertiary_color: 'crimson',
		heading: 'indigo-11', border_color: 'indigo-7',
	}),
	pony2: make_preset('Pink (Pony)', {
		theme_color: 'pink', neutral_color: 'gray',
		primary_color: 'pink', secondary_color: 'orange', tertiary_color: 'crimson',
		heading: 'pink-12', border_color: 'pink-9', border_radius: 12,
	}),
	green: make_preset('Green', {
		theme_color: 'green', neutral_color: 'sage',
		primary_color: 'green', secondary_color: 'teal', tertiary_color: 'crimson',
		heading: 'green-11', border_color: 'green-7',
	}),
	red: make_preset('Red', {
		theme_color: 'red', neutral_color: 'mauve',
		primary_color: 'red', secondary_color: 'amber', tertiary_color: 'blue',
		heading: 'red-11', border_color: 'red-7',
	}),
	yellow: make_preset('Yellow', {
		theme_color: 'yellow', neutral_color: 'sand',
		primary_color: 'yellow', secondary_color: 'orange', tertiary_color: 'blue',
		heading: 'yellow-12', border_color: 'yellow-7',
	}),
};

type PresetOptions = {
	theme_color: string;
	neutral_color: string;
	primary_color: string;
	secondary_color: string;
	tertiary_color: string;
	heading?: string;
	border_color?: string;
	border_radius?: number;
	text_font?: string;
	text_weight?: number;
	text_line_height?: number;
	headings_font?: string;
	headings_weight?: number;
	headings_scale?: number;
};

function make_preset(name: string, opts: PresetOptions): ThemeConfig {
	return {
		name,
		colors: {
			theme_color: opts.theme_color,
			neutral_color: opts.neutral_color,
			primary_color: opts.primary_color,
			secondary_color: opts.secondary_color,
			tertiary_color: opts.tertiary_color,
			semantic_colors: {
				success: 'green', warning: 'orange', danger: 'red', info: 'blue',
				neutral: 'gray', negative: 'plum', positive: 'mint', default: 'gray',
			},
			context_colors: { active: opts.primary_color, selected: opts.primary_color },
			accent: opts.theme_color,
			background: `${opts.primary_color}-1`,
			text: `${opts.neutral_color}-12`,
			heading: opts.heading ?? `${opts.theme_color}-11`,
			text_shy: 'gray-10',
			text_inverse: 'gray-1',
		},
		fonts: {
			text: {
				name: opts.text_font ?? 'sans',
				base_size: 16,
				scale: 1.2,
				weight: opts.text_weight ?? 400,
				line_height: opts.text_line_height ?? 1.5,
			},
			headings: {
				name: opts.headings_font ?? 'sans',
				base_size: 16,
				scale: opts.headings_scale ?? 1.2,
				weight: opts.headings_weight ?? 600,
			},
		},
		border: {
			color: opts.border_color ?? `${opts.theme_color}-7`,
			width: 1,
			radius: opts.border_radius ?? 8,
		},
		spacing: { xs: 4, sm: 8, md: 16, lg: 24 },
	};
}

/** Create a default theme config */
export function make_default(): ThemeConfig {
	return structuredClone(theme_presets.blue);
}
