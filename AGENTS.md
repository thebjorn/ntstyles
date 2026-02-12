# AGENTS.md

This file provides guidance when working with code in this package.

This file extends and overrides the default AGENTS.md file in the root of the repository.

## Package Overview

This is the **styles** package - the Yerbu design system. It provides SCSS styles, design tokens, and theme definitions used across the project. The package also includes a SvelteKit-based preview application for viewing themes and documentation.

## Commands

```bash
# Development server (theme preview app)
pnpm dev              # Runs on port 5189

# Build
pnpm build

# Linting
pnpm lint             # Runs stylelint
pnpm lint:style       # Same as above
pnpm lint:style:fix   # Auto-fix lint issues

# Documentation
pnpm docs             # Generate TypeDoc documentation
pnpm docs:watch       # Watch mode
```

## Architecture

### SCSS Directory Structure (src/scss/)

The architecture is based on the [Sass Guidelines 7-1 pattern](https://sass-guidelin.es/#architecture) but adapted for design systems:

```
src/scss/
├── main.scss         # Entry point - imports all modules in order
├── _layerdefs.scss   # CSS @layer definitions
├── atoms/            # Sass helpers (functions, mixins, variables) - NO CSS output
├── foundation/       # Reset, typography, design tokens, breakpoints
├── themes/           # Theme definitions, colors, semantic colors
│   ├── radix-colors/ # Radix color palettes
│   └── themedefs/    # Theme definition files
├── layout/           # Grid system, document sections, grouping content
├── widgets/          # UI components (buttons, cards, forms, tables)
├── pagetypes/        # Page-specific styles
├── utils/            # Utility classes, browser fixes, print styles
└── vendor/           # Third-party styles (prism, etc.)
```

### CSS Layers (in order)

The project uses CSS `@layer` for specificity control:

1. `yoda-reset` - CSS reset
2. `yoda-base` - Base element styles
3. `yoda-typography` - Font definitions
4. `yoda-theme` - Theme variables
5. `yoda-layout` - Layout primitives
6. `yoda-layout-mq` - Responsive layout
7. `yoda-colors` - Color utilities
8. `yoda-forms-core` - Form base styles
9. `yoda-forms` - Form components
10. `yoda-core` - Core components
11. `yoda-components` - UI components
12. `yoda-utils` - Utility classes
13. `yoda-debug` - Debug styles

### Import Pattern

Uses Sass `@use` and `@forward` (not deprecated `@import`). The atoms folder uses `_index.scss` to re-export all helpers:

```scss
// In component files
@use "../atoms" as *;
```

### Exported Mixins (mixins.scss)

Available for external use via `styles/mixins.scss`:

```scss
// Media queries
@include mq(xs) { }      // min-width breakpoint
@include mq-max(xs) { }  // max-width breakpoint

// Container queries
@include cq(sm) { }      // min-width container
@include cq-max(sm) { }  // max-width container
```

### Theme/Color System

Semantic color tokens follow the pattern:
```
sentiment-usage-prominence-interaction
```

- **Sentiment**: default, success, warning, danger, upsell, beta
- **Usage**: background, text, icon, border
- **Prominence**: default, weak, medium, strong
- **Interaction**: default, hover, active, disabled

Defaults are omitted from token names (e.g., `selected-text-hover` not `selected-text-default-hover`).

## SvelteKit Preview App

- `src/routes/` - Theme preview pages (not part of exported styles)
- Uses mdsvex for Markdown processing
- Configured for Vercel deployment with Node.js 22.x

### Path Aliases

- `$css` → `./src/scss`
- `$routes` → `./src/routes`

## Stylelint Rules

Key rules enforced:
- Use named colors where possible
- Always quote font-family names where required
- Use named font-weight where possible
- Always quote URLs
- No descending specificity
- No duplicate selectors
- Allows `:global` pseudo-class (Svelte)
- Allows `lost-*` properties (Lost Grid)
