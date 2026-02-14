/**
 * Custom palette generator — ports the Radix UI custom color algorithm.
 *
 * Given a single hex color, generates a 12-step scale that follows
 * Radix color conventions (backgrounds → components → borders → solid → text).
 *
 * Based on: https://github.com/radix-ui/website/blob/main/components/generateRadixColors.tsx
 */

import Color from 'colorjs.io';
import BezierEasing from 'bezier-easing';
import { colors_p3, color_names, gray_color_names } from '$lib/radix-colors/light-colors';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ArrayOf12<T> = [T, T, T, T, T, T, T, T, T, T, T, T];
const INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

// ---------------------------------------------------------------------------
// Pre-compute Radix P3 scales in OKLCH (lazy, computed once)
// ---------------------------------------------------------------------------

let _light_scales: Record<string, ArrayOf12<Color>> | null = null;
let _light_gray_scales: Record<string, ArrayOf12<Color>> | null = null;

function get_light_scales(): Record<string, ArrayOf12<Color>> {
	if (_light_scales) return _light_scales;
	_light_scales = {} as Record<string, ArrayOf12<Color>>;
	for (const name of color_names) {
		const p3 = colors_p3[name];
		if (!p3) continue;
		const values = Object.values(p3) as string[];
		_light_scales[name] = values.map((str) => new Color(str).to('oklch')) as ArrayOf12<Color>;
	}
	return _light_scales;
}

function get_light_gray_scales(): Record<string, ArrayOf12<Color>> {
	if (_light_gray_scales) return _light_gray_scales;
	_light_gray_scales = {} as Record<string, ArrayOf12<Color>>;
	for (const name of gray_color_names) {
		const p3 = colors_p3[name];
		if (!p3) continue;
		const values = Object.values(p3) as string[];
		_light_gray_scales[name] = values.map((str) => new Color(str).to('oklch')) as ArrayOf12<Color>;
	}
	return _light_gray_scales;
}

// ---------------------------------------------------------------------------
// Easing curves
// ---------------------------------------------------------------------------

const LIGHT_MODE_EASING: [number, number, number, number] = [0, 2, 0, 2];

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Generate a 12-step accent color scale from a single hex value.
 * Returns an array of 12 hex strings.
 */
export function generate_custom_scale(
	accent_hex: string,
	background_hex = '#FFFFFF',
): string[] {
	const all_scales = get_light_scales();
	const gray_scales = get_light_gray_scales();
	const background_color = new Color(background_hex).to('oklch');
	const accent_base = new Color(accent_hex).to('oklch');

	// Generate gray scale from the accent hue (tinted neutral)
	const gray_base_mid = new Color('oklch', [0.55, 0.02, accent_base.coords[2] || 0]);
	const gray_scale_colors = get_scale_from_color(gray_base_mid, gray_scales, background_color);

	// Generate accent scale
	let accent_scale = get_scale_from_color(accent_base, all_scales, background_color);

	// If the accent is pure white/black, fall back to gray
	const accent_hex_check = accent_base.to('srgb').toString({ format: 'hex' });
	if (accent_hex_check === '#000' || accent_hex_check === '#fff') {
		accent_scale = gray_scale_colors.map((c) => c.clone()) as ArrayOf12<Color>;
	}

	// Fix step 9 (solid) and step 10 (hover)
	const [step9, _contrast] = get_step9_colors(accent_scale, accent_base);
	accent_scale[8] = step9;
	accent_scale[9] = get_button_hover_color(step9, [accent_scale]);

	// Limit saturation of text colors (steps 11-12)
	const max_chroma = Math.max(accent_scale[8].coords[1], accent_scale[7].coords[1]);
	accent_scale[10].coords[1] = Math.min(max_chroma, accent_scale[10].coords[1]);
	accent_scale[11].coords[1] = Math.min(max_chroma, accent_scale[11].coords[1]);

	return accent_scale.map((c) => c.to('srgb').toString({ format: 'hex' }));
}

/**
 * Generate a 12-step gray/neutral scale from a single hex value.
 */
export function generate_custom_gray_scale(
	gray_hex: string,
	background_hex = '#FFFFFF',
): string[] {
	const gray_scales = get_light_gray_scales();
	const background_color = new Color(background_hex).to('oklch');
	const gray_base = new Color(gray_hex).to('oklch');

	const scale = get_scale_from_color(gray_base, gray_scales, background_color);
	return scale.map((c) => c.to('srgb').toString({ format: 'hex' }));
}

// ---------------------------------------------------------------------------
// Core algorithm (ported from Radix)
// ---------------------------------------------------------------------------

function get_step9_colors(
	scale: ArrayOf12<Color>,
	accent_base: Color,
): [Color, Color] {
	const ref_bg = scale[0];
	const distance = accent_base.deltaEOK(ref_bg) * 100;

	// If close to background, use the scale's own step 9
	if (distance < 25) {
		return [scale[8], get_text_color(scale[8])];
	}
	return [accent_base, get_text_color(accent_base)];
}

function get_button_hover_color(source: Color, scales: ArrayOf12<Color>[]) {
	const [L, C, H] = source.coords;
	const new_l = L > 0.4 ? L - 0.03 / (L + 0.1) : L + 0.03 / (L + 0.1);
	const new_c = L > 0.4 && !isNaN(H) ? C * 0.93 : C;
	const hover = new Color('oklch', [new_l, new_c, H]);

	// Find closest in-scale color to donate chroma and hue
	let closest = hover;
	let min_dist = Infinity;
	for (const scale of scales) {
		for (const color of scale) {
			const d = hover.deltaEOK(color);
			if (d < min_dist) {
				min_dist = d;
				closest = color;
			}
		}
	}
	hover.coords[1] = closest.coords[1];
	hover.coords[2] = closest.coords[2];
	return hover;
}

function get_text_color(background: Color): Color {
	const white = new Color('oklch', [1, 0, 0]);
	if (Math.abs(white.contrastAPCA(background)) < 40) {
		const [L, C, H] = background.coords;
		return new Color('oklch', [0.25, Math.max(0.08 * C, 0.04), H]);
	}
	return white;
}

/**
 * Find the two closest Radix scales to the source color,
 * mix them proportionally, and adjust hue/chroma/lightness.
 */
function get_scale_from_color(
	source: Color,
	scales: Record<string, ArrayOf12<Color>>,
	background_color: Color,
): ArrayOf12<Color> {
	// Collect distances from source to every color in every scale
	const all_colors: { scale: string; color: Color; distance: number }[] = [];
	for (const [name, scale] of Object.entries(scales)) {
		for (const color of scale) {
			all_colors.push({ scale: name, distance: source.deltaEOK(color), color });
		}
	}
	all_colors.sort((a, b) => a.distance - b.distance);

	// Deduplicate by scale name (keep closest per scale)
	let closest = all_colors.filter(
		(c, i, arr) => i === arr.findIndex((v) => v.scale === c.scale),
	);

	// Avoid two grays as closest pair (they're too similar to each other)
	const gray_names_set = new Set(gray_color_names as readonly string[]);
	const all_grays = closest.every((c) => gray_names_set.has(c.scale));
	if (!all_grays && gray_names_set.has(closest[0].scale)) {
		while (closest.length > 1 && gray_names_set.has(closest[1].scale)) {
			closest.splice(1, 1);
		}
	}

	const color_a = closest[0];
	const color_b = closest[1];

	// Triangle interpolation to determine mix ratio
	const a = color_b.distance;
	const b = color_a.distance;
	const c = color_a.color.deltaEOK(color_b.color);

	const cos_a = (b ** 2 + c ** 2 - a ** 2) / (2 * b * c);
	const rad_a = Math.acos(cos_a);
	const sin_a = Math.sin(rad_a);

	const cos_b = (a ** 2 + c ** 2 - b ** 2) / (2 * a * c);
	const rad_b = Math.acos(cos_b);
	const sin_b = Math.sin(rad_b);

	const tan_c1 = cos_a / sin_a;
	const tan_c2 = cos_b / sin_b;

	const ratio = Math.max(0, tan_c1 / tan_c2) * 0.5;

	// Mix the two closest scales
	const scale_a = scales[color_a.scale];
	const scale_b = scales[color_b.scale];
	const scale = INDICES.map((i) =>
		new Color(Color.mix(scale_a[i], scale_b[i], ratio)).to('oklch'),
	) as ArrayOf12<Color>;

	// Find closest color in the mixed scale
	const base_color = scale
		.slice()
		.sort((x, y) => source.deltaEOK(x) - source.deltaEOK(y))[0];

	// Chroma ratio
	const ratio_c = source.coords[1] / base_color.coords[1];

	// Adjust hue and chroma
	for (const color of scale) {
		color.coords[1] = Math.min(source.coords[1] * 1.5, color.coords[1] * ratio_c);
		color.coords[2] = source.coords[2];
	}

	// Adjust lightness for light mode
	if (scale[0].coords[0] > 0.5) {
		const lightness_scale = scale.map(({ coords }) => coords[0]);
		const bg_l = Math.max(0, Math.min(1, background_color.coords[0]));
		const new_lightness = transpose_progression_start(bg_l, [1, ...lightness_scale], LIGHT_MODE_EASING);
		new_lightness.shift(); // remove the added white step
		new_lightness.forEach((l, i) => {
			scale[i].coords[0] = l;
		});
	}

	return scale;
}

// ---------------------------------------------------------------------------
// Easing helpers
// ---------------------------------------------------------------------------

function transpose_progression_start(
	to: number,
	arr: number[],
	curve: [number, number, number, number],
): number[] {
	const fn = BezierEasing(...curve);
	const last_index = arr.length - 1;
	const diff = arr[0] - to;
	return arr.map((n, i) => n - diff * fn(1 - i / last_index));
}
