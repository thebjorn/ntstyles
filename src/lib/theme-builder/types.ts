/**
 * Theme configuration type matching the SCSS theme map structure
 * from themes/themedefs/_make-theme.scss
 */
export type ThemeConfig = {
	name: string;
	colors: {
		theme_color: string;       // Radix color name (e.g., "blue")
		neutral_color: string;     // Radix gray-family name (e.g., "slate")
		primary_color: string;
		secondary_color: string;
		tertiary_color: string;
		semantic_colors: Record<string, string>;  // name → Radix color name
		context_colors: Record<string, string>;   // name → Radix color name
		accent: string;            // Radix color name
		background: string;        // color-step (e.g., "blue-1")
		text: string;              // color-step (e.g., "gray-12")
		heading: string;           // color-step
		text_shy: string;          // color-step
		text_inverse: string;      // color-step
	};
	fonts: {
		text: {
			name: string;          // font family key (e.g., "sans", "lexend")
			base_size: number;     // px
			scale: number;         // typographic scale multiplier
			weight: number;
			line_height: number;
		};
		headings: {
			name: string;
			base_size: number;
			scale: number;
			weight: number;
		};
	};
	border: {
		color: string;             // color-step (e.g., "blue-7")
		width: number;             // px
		radius: number;            // px
	};
	spacing: {
		xs: number;
		sm: number;
		md: number;
		lg: number;
	};
};
