# STATUS — @norsktest/ntstyles

> Last updated: 2026-02-14

## Package Info

| Field | Value |
|-------|-------|
| Name | `@norsktest/ntstyles` |
| Version | `0.1.0` |
| Branch | `master` |
| SCSS files | ~285 (across 9 directories) |
| Dependencies | 2 runtime, 23 dev |

## Build Status

| Check | Status | Details |
|-------|--------|---------|
| **Build (`vite build`)** | PASSING | Homepage search removed; layout SearchBox provides search |
| **CSS build (`build:css`)** | PASSING | 16 targets: full, core, 11 themes, 3 brand colors |
| **Lint (`stylelint`)** | PASSING | `postcss-html` installed; 18 pre-existing Svelte lint warnings remain |
| **SassDoc (`sassdoc`)** | PASSING | Generates to `docs/sassdoc/` |
| **Tests (`vitest`)** | PASSING | 12 tests via sass-true |

## CSS Build Outputs

| Output | Size | Contents |
|--------|------|----------|
| `dist/ntstyles.css` | ~1,456 KB | Full build (backward-compatible) |
| `dist/ntstyles-core.css` | ~653 KB | Core — no themes, no brand colors, keeps `data-accent-color` loops |
| `dist/themes/<name>.css` | 59–77 KB each | Per-theme CSS (11 files) |
| `dist/colors/<brand>.css` | 16–63 KB each | Per-brand color palettes (krible, runner, finaut) |

SCSS entry points: `main.scss` (full), `main-core.scss` (core), `entries/theme-*.scss` (per-theme), `entries/colors-*.scss` (per-brand).

## CI/CD

GitLab CI pipeline (`.gitlab-ci.yml`):
- **test** stage: `pnpm test` + `pnpm build:css`
- **publish** stage: builds CSS, publishes to GitLab npm registry (on version tags or manual trigger from default branch)

## Recent Changes

- **Modular CSS build**: Restructured SCSS into modular entry points; `build:css` now produces core, per-theme, and per-brand outputs
- **New SCSS files**: `themes/_core.scss`, `themes/_defaults.scss`, `themedefs/_shared.scss`, radix-colors group files (`_standard.scss`, `_krible.scss`, `_runner.scss`, `_finaut.scss`), `main-core.scss`, 11 theme entries, 3 color entries
- **Unused import cleanup**: Removed `@use "themedefs"` from `_text.scss`, `@use "radix-colors"` from `_semantic-colors.scss`, `@use "../themes"` from widget files — prevented themes leaking into core build
- **Package exports**: Added `./core`, `./scss/core`, `./themes/*.css`, `./colors/*.css`
- **GitLab CI**: Added `.gitlab-ci.yml` with test and publish stages
- **Sass fix**: Updated `if()` syntax in `_columns.scss` to modern CSS `if(sass(...): ...; else: ...)` format
- **Layer rename**: All CSS layers renamed from `yoda-*` to `ntstyles-*`
- **Build fix**: Removed broken search imports from `+page.svelte`
- **Dependency fix**: Installed `postcss-html` for stylelint
- **Syntax fix**: Added missing semicolons in `widgets/_modal.scss`
- **SassDoc setup**: Installed sassdoc, added `docs:scss` script, converted key atom comments to `///` format

## TODO Summary

| Category | Open Issues |
|----------|-------------|
| Critical / build blockers | 0 (2 fixed) |
| FIXME/XXX comments in code | 15 |
| Empty / stub files | 5 |
| Dead code / commented-out blocks | 4 |
| `!important` overuse in components | 8 locations |
| Hardcoded colors in widgets | 5 files |
| Accessibility gaps | 3 |
| Typography inconsistencies | 2 |
| Architecture / organization | 3 (1 addressed) |
| CSS size optimization | 1 (3 done) |
| Documentation gaps | 1 (1 fixed) |
| **Total open issues** | **~47** |
| **Feature requests** | 1 (Theme Builder) |

See [TODO.md](./TODO.md) for full details.

## SCSS File Distribution

| Directory | Files | Purpose |
|-----------|-------|---------|
| `atoms/` | 8 | Sass helpers (functions, mixins, variables) |
| `foundation/` | 19 | Reset, typography, design tokens, breakpoints |
| `themes/` | ~210 | Theme definitions, colors, radix palettes, group files |
| `entries/` | 14 | Standalone entry points for modular builds |
| `layout/` | 7 | Grid system, document sections |
| `widgets/` | 25 | UI components |
| `pagetypes/` | 1 | Page-specific styles (empty stub) |
| `utils/` | 6 | Utility classes, print, browser fixes |
| `vendor/` | 2 | Third-party styles |

## Recent Git History

```
052c796 Enhance testing capabilities and update documentation
8514ba4 Add workspace root path and edit link to styledocs pages
7b4091b Enhance search functionality and update documentation
8d4123c Update dependencies and enhance Svelte components with derived state management
c7efbdd Initial commit: @norsktest/ntstyles design system
```
