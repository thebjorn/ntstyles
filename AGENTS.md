# AGENTS.md

This file provides guidance when working with code in this package.

## Package Overview

This is the **@norsktest/ntstyles** package - the Yerbu design system. It provides SCSS styles, design tokens, and theme definitions used across the project. The package also includes a SvelteKit-based preview application for viewing themes and documentation.

## Commands

```bash
# Development server (theme preview app)
pnpm dev              # Runs on port 5189

# Build
pnpm build            # SvelteKit build (preview app)
pnpm build:css        # Compile all CSS outputs (full, core, themes, colors)

# Testing
pnpm test             # Run SCSS unit tests (vitest + sass-true)
pnpm test:watch       # Watch mode

# Linting
pnpm lint             # Runs stylelint
pnpm lint:style       # Same as above
pnpm lint:style:fix   # Auto-fix lint issues

# Documentation
pnpm docs             # Generate TypeDoc documentation
pnpm docs:scss        # Generate SassDoc documentation
pnpm docs:watch       # Watch mode

# Search embeddings
OPENAI_API_KEY=xxx pnpm generate:embeddings  # Regenerate search embeddings
```

## Architecture

### SCSS Directory Structure (src/scss/)

The architecture is based on the [Sass Guidelines 7-1 pattern](https://sass-guidelin.es/#architecture) but adapted for design systems:

```
src/scss/
├── main.scss           # Full entry point - imports all modules
├── main-core.scss      # Core entry point - no themes, no brand colors
├── _layerdefs.scss     # CSS @layer definitions
├── atoms/              # Sass helpers (functions, mixins, variables) - NO CSS output
├── foundation/         # Reset, typography, design tokens, breakpoints
├── themes/             # Theme definitions, colors, semantic colors
│   ├── _index.scss     # Full themes (all colors + all theme defs)
│   ├── _core.scss      # Core themes (standard colors + shared utils only)
│   ├── _defaults.scss  # :root vars, .dark vars, gradient classes
│   ├── radix-colors/   # Radix color palettes
│   │   ├── _index.scss     # All colors (standard + brand)
│   │   ├── _standard.scss  # 126 standard Radix palettes
│   │   ├── _krible.scss    # Krible brand colors (19 files)
│   │   ├── _runner.scss    # Runner brand colors (5 files)
│   │   └── _finaut.scss    # Finaut brand colors (5 files)
│   └── themedefs/      # Theme definition files
│       ├── _index.scss     # All 11 themes + shared utilities
│       └── _shared.scss    # Shared utility classes (accent-color loops)
├── entries/            # Standalone entry points for modular builds
│   ├── theme-*.scss    # Per-theme entry points (11 files)
│   └── colors-*.scss   # Per-brand color entry points (3 files)
├── layout/             # Grid system, document sections, grouping content
├── widgets/            # UI components (buttons, cards, forms, tables)
├── pagetypes/          # Page-specific styles
├── utils/              # Utility classes, browser fixes, print styles
└── vendor/             # Third-party styles (prism, etc.)
```

### Modular CSS Build

The build system (`scripts/build-css.js`) produces modular CSS outputs:

| Output | Size | Contents |
|--------|------|----------|
| `dist/ntstyles.css` | ~1,456 KB | Full build (backward-compatible) |
| `dist/ntstyles-core.css` | ~653 KB | Core — no themes, no brand colors |
| `dist/themes/<name>.css` | 59–77 KB each | Per-theme CSS (11 files) |
| `dist/colors/<brand>.css` | 16–63 KB each | Per-brand color palettes (3 files) |

Build command: `pnpm build:css`

### CSS Layers (in order)

The project uses CSS `@layer` for specificity control:

1. `ntstyles-reset` - CSS reset
2. `ntstyles-base` - Base element styles
3. `ntstyles-typography` - Font definitions
4. `ntstyles-theme` - Theme variables
5. `ntstyles-layout` - Layout primitives
6. `ntstyles-layout-mq` - Responsive layout
7. `ntstyles-colors` - Color utilities
8. `ntstyles-forms-core` - Form base styles
9. `ntstyles-forms` - Form components
10. `ntstyles-core` - Core components
11. `ntstyles-components` - UI components
12. `ntstyles-utils` - Utility classes
13. `ntstyles-debug` - Debug styles

### Import Pattern

Uses Sass `@use` and `@forward` (not deprecated `@import`). The atoms folder uses `_index.scss` to re-export all helpers:

```scss
// In component files
@use "../atoms" as *;
```

### Package Exports

Consumers can import specific subsets:

```js
// Full build (backward-compatible)
import '@norsktest/ntstyles'                   // → dist/ntstyles.css
import '@norsktest/ntstyles/scss'              // → src/scss/main.scss

// Core build (no themes, no brand colors)
import '@norsktest/ntstyles/core'              // → dist/ntstyles-core.css
import '@norsktest/ntstyles/scss/core'         // → src/scss/main-core.scss

// Individual themes
import '@norsktest/ntstyles/themes/blue.css'   // → dist/themes/blue.css

// Brand color palettes
import '@norsktest/ntstyles/colors/krible.css' // → dist/colors/krible.css

// Mixins for external use
import '@norsktest/ntstyles/scss/mixins'       // → src/scss/atoms/export-mixins.scss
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

### Search System

The documentation site uses AI-powered semantic search with OpenAI embeddings:

- **Pre-computed embeddings**: All docs are embedded via `text-embedding-3-small` and stored in `src/routes/embeddings.json/embeddings.json`
- **Runtime query embedding**: User queries hit `/api/embed` which calls OpenAI to vectorize the search term
- **Client-side ranking**: Cosine similarity computed in-browser against all document embeddings
- **Key files**: `src/lib/search.ts` (core logic), `src/lib/SearchBox.svelte` (UI), `scripts/generate-embeddings.js` (build script)
- **Requires**: `OPENAI_API_KEY` environment variable for both embedding generation and runtime search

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
