import type { ThemeConfig } from './types';
import { font_families, get_custom_palette_names, get_color_steps, is_custom_palette } from './theme-data';

/**
 * Color usage names → step numbers
 * Matches $color-usage-names in _make-theme.scss
 */
const COLOR_USAGE_MAP: Record<string, number> = {
	'base': 1,
	'bg-subtle': 2,
	'bg': 3,
	'bg-hover': 4,
	'bg-active': 5,
	'surface-1': 3,
	'surface-2': 4,
	'surface-3': 5,
	'line': 6,
	'border': 7,
	'border-hover': 8,
	'solid': 9,
	'solid-hover': 10,
	'text': 11,
	'text-contrast': 12,
};

/** Generate name-color aliases (mirrors the SCSS name-color mixin) */
function gen_name_color(name: string, color: string): string[] {
	const lines: string[] = [];
	for (const [usage, step] of Object.entries(COLOR_USAGE_MAP)) {
		lines.push(`--${name}-${usage}: var(--${color}-${step});`);
		lines.push(`--${name}-${step}: var(--${color}-${step});`);
		lines.push(`--${name}-a${step}: var(--${color}-a${step});`);
		lines.push(`--on-${name}-${usage}: var(--on-${color}-${step});`);
		lines.push(`--on-${name}-${step}: var(--on-${color}-${step});`);
	}
	return lines;
}

/** Resolve font family key to CSS value */
function resolve_font(name: string): string {
	return font_families[name] ?? name;
}

/**
 * Generate all CSS custom properties for a theme config.
 * Returns an array of "property: value" strings (without the -- prefix wrapper).
 */
export function generate_properties(config: ThemeConfig): string[] {
	const lines: string[] = [];

	// ── custom palette definitions ──
	// Emit raw hex values for any custom palettes referenced by the theme
	const custom_names = get_custom_palette_names();
	const used_color_names = new Set([
		config.colors.theme_color, config.colors.neutral_color,
		config.colors.primary_color, config.colors.secondary_color,
		config.colors.tertiary_color, config.colors.accent,
		...Object.values(config.colors.semantic_colors),
		...Object.values(config.colors.context_colors),
	]);

	const emitted_custom = custom_names.filter((n) => used_color_names.has(n));
	if (emitted_custom.length > 0) {
		lines.push('/* Custom palette definitions */');
		for (const name of emitted_custom) {
			const steps = get_color_steps(name);
			for (let i = 0; i < 12; i++) {
				lines.push(`--${name}-${i + 1}: ${steps[i]};`);
			}
			// Also emit on-* contrast tokens (white for dark steps, dark for light)
			for (let i = 0; i < 12; i++) {
				const on_color = i >= 8 ? '#fff' : '#000';
				lines.push(`--on-${name}-${i + 1}: ${on_color};`);
			}
			// Alpha placeholders (solid colors, no alpha)
			for (let i = 0; i < 12; i++) {
				lines.push(`--${name}-a${i + 1}: ${steps[i]};`);
			}
		}
		lines.push('');
	}

	// ── std-color-names ──
	lines.push('/* Named color aliases */');
	lines.push(...gen_name_color('theme', config.colors.theme_color));
	lines.push(...gen_name_color('accent', config.colors.accent));
	lines.push(...gen_name_color('neutral', config.colors.neutral_color));
	lines.push(...gen_name_color('primary', config.colors.primary_color));
	lines.push(...gen_name_color('secondary', config.colors.secondary_color));
	lines.push(...gen_name_color('tertiary', config.colors.tertiary_color));

	// ── set-colors ──
	lines.push('');
	lines.push('/* Core color tokens */');
	lines.push(`--background-color: var(--${config.colors.background});`);
	lines.push(`--text-color: var(--${config.colors.text});`);
	lines.push(`--heading-color: var(--${config.colors.heading});`);
	lines.push(`--accent-color: var(--${config.colors.accent}-9);`);
	lines.push(`--text-color-shy: var(--${config.colors.text_shy});`);
	lines.push(`--text-color-inverse: var(--${config.colors.text_inverse});`);

	// primary/secondary/tertiary ranges 1-12
	for (let i = 1; i <= 12; i++) {
		lines.push(`--primary-${i}: var(--${config.colors.primary_color}-${i});`);
		lines.push(`--secondary-${i}: var(--${config.colors.secondary_color}-${i});`);
		lines.push(`--tertiary-${i}: var(--${config.colors.tertiary_color}-${i});`);
	}

	// surface 1-4
	for (let i = 1; i <= 4; i++) {
		lines.push(`--surface-${i}: var(--${config.colors.primary_color}-${i});`);
	}

	// container ranges
	for (let i = 2; i <= 6; i++) {
		lines.push(`--container-a-${i - 1}: var(--${config.colors.primary_color}-${i});`);
	}
	for (let i = 2; i <= 9; i++) {
		lines.push(`--container-b-${i - 1}: var(--${config.colors.secondary_color}-${i});`);
	}
	for (let i = 2; i <= 9; i++) {
		lines.push(`--container-d-${i - 1}: var(--${config.colors.tertiary_color}-${i});`);
	}

	// ── semantic colors ──
	lines.push('');
	lines.push('/* Semantic colors */');
	for (const [name, color] of Object.entries(config.colors.semantic_colors)) {
		lines.push(`--${name}: var(--${color}-9);`);
		lines.push(`--on-${name}: var(--on-${color}-9);`);
		lines.push(`--${name}-active: var(--${color}-10);`);
		lines.push(`--on-${name}-active: var(--on-${color}-10);`);
		lines.push(`--${name}-hover: var(--${color}-11);`);
		lines.push(`--on-${name}-hover: var(--on-${color}-11);`);
		lines.push(...gen_name_color(name, color));
	}

	// ── context colors ──
	lines.push('');
	lines.push('/* Context colors */');
	for (const [name, color] of Object.entries(config.colors.context_colors)) {
		lines.push(...gen_name_color(name, color));
	}

	// ── fonts ──
	lines.push('');
	lines.push('/* Typography */');
	lines.push(`--font-family-text: ${resolve_font(config.fonts.text.name)};`);
	lines.push(`--font-size-text: ${config.fonts.text.base_size}px;`);
	lines.push(`--font-weight-text: ${config.fonts.text.weight};`);
	lines.push(`--font-lineheight-text: ${config.fonts.text.line_height};`);

	const hf = resolve_font(config.fonts.headings.name);
	lines.push(`--font-family-headings: ${hf};`);
	for (let i = 1; i <= 6; i++) {
		lines.push(`--font-family-h${i}: ${hf};`);
		const size = config.fonts.headings.base_size * Math.pow(config.fonts.headings.scale, 6 - i);
		lines.push(`--font-size-h${i}: ${size.toFixed(2)}px;`);
		lines.push(`--line-height-h${i}: 1.1;`);
	}

	// ── border ──
	lines.push('');
	lines.push('/* Border */');
	lines.push(`--border-color: var(--${config.border.color});`);
	lines.push(`--border-width: ${config.border.width}px;`);
	lines.push(`--border-radius: ${config.border.radius}px;`);
	lines.push(`--border-solid: var(--border-width) solid var(--border-color);`);
	lines.push(`--border-solid-hover: var(--border-width) solid var(--${config.colors.theme_color}-8);`);
	lines.push(`--border: var(--border-solid);`);

	// ── focus ──
	lines.push('');
	lines.push('/* Focus */');
	lines.push(`--focus-outline-color: var(--${config.colors.accent}-9);`);
	lines.push(`--focus-outline-width: 2px;`);
	lines.push(`--focus-outline-offset: 2px;`);

	// ── spacing ──
	lines.push('');
	lines.push('/* Spacing */');
	lines.push(`--theme-space-xs: ${config.spacing.xs}px;`);
	lines.push(`--theme-space-sm: ${config.spacing.sm}px;`);
	lines.push(`--theme-space-md: ${config.spacing.md}px;`);
	lines.push(`--theme-space-lg: ${config.spacing.lg}px;`);

	// ── gradients (defaults) ──
	lines.push('');
	lines.push('/* Gradients */');
	lines.push(`--gradient-theme-1: linear-gradient(to right, var(--primary-6) 61.8%, var(--secondary-6));`);
	lines.push(`--on-gradient-theme-1: var(--on-primary-6);`);

	return lines;
}

/**
 * Generate inline style string for the preview container.
 * Filters out comments and blank lines.
 */
export function generate_style_string(config: ThemeConfig): string {
	return generate_properties(config)
		.filter(line => line && !line.startsWith('/*'))
		.join(' ');
}

/**
 * Generate the full CSS file export with @layer wrapper.
 */
export function generate_css_file(config: ThemeConfig, selector = '[data-theme="custom"]'): string {
	const props = generate_properties(config);
	const indented = props.map(line => (line === '' || line.startsWith('/*')) ? `    ${line}` : `    ${line}`).join('\n');
	return `@layer ntstyles-theme {\n  ${selector} {\n${indented}\n  }\n}\n`;
}

/**
 * Generate JSON export matching the SCSS theme map structure.
 */
export function generate_scss_map_json(config: ThemeConfig): object {
	return {
		colors: {
			'theme-color': config.colors.theme_color,
			'neutral-color': config.colors.neutral_color,
			'primary-color': config.colors.primary_color,
			'secondary-color': config.colors.secondary_color,
			'tertiary-color': config.colors.tertiary_color,
			'semantic-colors': config.colors.semantic_colors,
			'context-colors': config.colors.context_colors,
			accent: config.colors.accent,
			background: config.colors.background,
			text: config.colors.text,
			heading: config.colors.heading,
			'text-shy': config.colors.text_shy,
			'text-inverse': config.colors.text_inverse,
		},
		fonts: {
			text: {
				name: config.fonts.text.name,
				base: `${config.fonts.text.base_size}px`,
				scale: config.fonts.text.scale,
				weight: config.fonts.text.weight,
				lineheight: config.fonts.text.line_height,
			},
			headings: {
				name: config.fonts.headings.name,
				base: `${config.fonts.headings.base_size}px`,
				scale: config.fonts.headings.scale,
				weight: config.fonts.headings.weight,
			},
		},
		border: {
			color: config.border.color,
			width: `${config.border.width}px`,
			radius: `${config.border.radius}px`,
		},
		layout: {
			space: {
				xs: `${config.spacing.xs}px`,
				sm: `${config.spacing.sm}px`,
				md: `${config.spacing.md}px`,
				lg: `${config.spacing.lg}px`,
			},
		},
	};
}
