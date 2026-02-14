# @norsktest/ntstyles

Norsktest design system. Provides SCSS styles, design tokens, and theme definitions.

All exported styles are located in the `./src/scss` folder.

Files in `./src/routes` are used to display the theme preview pages.

## Installation

```bash
pnpm add @norsktest/ntstyles
```

## Usage

### Full build (backward-compatible)

```scss
// SCSS
@use '@norsktest/ntstyles';
```

```js
// CSS
import '@norsktest/ntstyles'  // → dist/ntstyles.css
```

### Core build (no themes, no brand colors)

```scss
@use '@norsktest/ntstyles/scss/core';
```

```js
import '@norsktest/ntstyles/core'  // → dist/ntstyles-core.css
```

### Individual themes

```js
import '@norsktest/ntstyles/themes/blue.css'
import '@norsktest/ntstyles/themes/krible.css'
```

Available themes: `pony2`, `yellow`, `blue`, `red`, `krible`, `ykrible`, `green`, `survey`, `finaut`, `linearb`, `doctheme`.

### Brand color palettes

```js
import '@norsktest/ntstyles/colors/krible.css'
import '@norsktest/ntstyles/colors/runner.css'
import '@norsktest/ntstyles/colors/finaut.css'
```

### Mixins

```scss
@use '@norsktest/ntstyles/scss/mixins' as *;

.my-component {
    @include mq(md) { width: 50%; }
}
```

## Build outputs

| Output | Size | Contents |
|--------|------|----------|
| `dist/ntstyles.css` | ~1,456 KB | Full build |
| `dist/ntstyles-core.css` | ~653 KB | Core — no themes, no brand colors |
| `dist/themes/<name>.css` | 59–77 KB each | Per-theme CSS (11 files) |
| `dist/colors/<brand>.css` | 16–63 KB each | Per-brand color palettes (3 files) |

## CSS layers

- ntstyles-reset
- ntstyles-base
- ntstyles-typography
- ntstyles-theme
- ntstyles-layout
- ntstyles-layout-mq
- ntstyles-colors
- ntstyles-forms-core
- ntstyles-forms
- ntstyles-core
- ntstyles-components
- ntstyles-utils
- ntstyles-debug

## Directory structure

```
src/scss/
├── main.scss           # Full entry point
├── main-core.scss      # Core entry point (no themes/brand colors)
├── atoms/              # Sass helpers (functions, mixins, variables)
├── foundation/         # Reset, typography, design tokens, breakpoints
├── themes/             # Theme definitions, colors, semantic colors
│   ├── radix-colors/   # Radix color palettes (grouped by brand)
│   └── themedefs/      # Theme definition files
├── entries/            # Standalone entry points for modular builds
├── layout/             # Grid system, document sections, grouping content
├── widgets/            # UI components (buttons, cards, forms, tables)
├── pagetypes/          # Page-specific styles
├── utils/              # Utility classes, browser fixes, print styles
└── vendor/             # Third-party styles
```

## Development

```bash
pnpm dev          # Dev server on port 5189
pnpm build:css    # Compile all CSS outputs
pnpm test         # Run SCSS unit tests
pnpm lint         # Run stylelint
```
