# TODO — @norsktest/ntstyles

## Critical / Build Blockers

- [x] **Build fails**: `src/routes/+page.svelte` imports `create_doc_index` and `search_posts_index` from `$lib/search.ts` — **Fixed**: removed homepage search (layout SearchBox provides search).
- [x] **Missing dependency `postcss-html`**: Stylelint fails because `postcss-html` is referenced as a custom syntax but not installed — **Fixed**: installed `postcss-html`.

## Code Quality — FIXME/XXX Comments

These are existing markers left in the code that need resolution:

- [ ] `widgets/_table.scss:6` — "this is a bit of a mess" — table styles need cleanup/restructuring
- [ ] `foundation/_design-tokens.scss:113` — "remove (not general)" — non-general token that should be removed or relocated
- [ ] `utils/_visual.scss:80` — "findables" — unclear intent, needs investigation
- [ ] `utils/_visual.scss:131` — "these do not pick up the theme colors" — visual utilities not respecting theme
- [ ] `foundation/_sizes.scss:8` — clashes with `foundation/_design-tokens.scss`
- [ ] `foundation/_typography.scss:132` — uncertain about font-size approach, references codepen
- [ ] `utils/_loading.scss:1` — "remove (use `<LoadingAnimation>` instead)" — dead code, should be deleted
- [ ] `foundation/_radius.scss:5` — "use values from `atoms/_raw-sizes.scss`" — hardcoded radius values
- [ ] `themes/_colorscheme.scss:1` — "atoms?" — file may belong in atoms/ instead of themes/
- [ ] `themes/_semantic-colors.scss:75` — "shy" sentiment overridden by theme, commented-out code
- [ ] `themes/_borders.scss:8` — "collect these in a defs file" — border definitions are scattered
- [ ] `themes/_borders.scss:34` — "layout?" — borders may belong in layout/
- [ ] `themes/themedefs/_make-theme.scss:80` — should fill in missing elements with defaults
- [ ] `themes/themedefs/_make-theme.scss:172,285,290` — concrete values that should be moved elsewhere
- [ ] `themes/themedefs/_blue.scss:34`, `_finaut.scss:36`, `_doctheme.scss:34`, `_linearb.scss:101`, `_krible.scss:35`, `_survey.scss:58` — "widgets?" — unclear if widget overrides belong in theme defs

## Missing Semicolons

- [x] `widgets/_modal.scss:14` — `background: var(--modal-backdrop-background)` — **Fixed**
- [x] `widgets/_modal.scss:36` — `padding: var(--p3)` — **Fixed**

## Empty / Stub Files

- [ ] `foundation/_breakpoints.scss` — empty file
- [ ] `pagetypes/_index.scss` — empty file
- [ ] `widgets/_animations.scss` — empty file
- [ ] `widgets/_border-ants.scss` — empty file
- [ ] `themes/_primary-secondary.scss` — entire file is commented out

## `!important` Usage (38 instances)

Most are in utility/print styles where `!important` is expected, but several are in component styles where they shouldn't be needed:

- [ ] `layout/_layout-tokens.scss` — 12 instances in layout utilities (border/radius overrides)
- [ ] `widgets/_dropdown-menu.scss:41,43,50` — padding, border, and text-align forced with `!important`
- [ ] `widgets/_buttons.scss:332` — text-decoration override
- [ ] `widgets/_lists.scss:36` — column-gap override
- [ ] `widgets/_indicators.scss:6` — aspect-ratio override
- [ ] `widgets/forms/_form-core.scss:78-79` — display/width overrides
- [ ] `widgets/forms/_form-layout.scss:70,73` — height/padding overrides
- [ ] `themes/_borders.scss:48,54` — color forced with `!important`

## Hardcoded Colors in Components

These widget files use raw hex values instead of design tokens/CSS variables:

- [ ] `widgets/_talk-bubbles.scss` — `#fff`, `#248bf5`, `#e5e5ea`, `#000` — should use semantic color tokens
- [ ] `widgets/_kbd.scss:2` — `border: 1px solid #aaa` — should use a border token
- [ ] `widgets/forms/_forms.scss:36-37` — `#848484` hardcoded for disabled state
- [ ] `widgets/forms/_forms.scss:50` — `#fff` hardcoded background
- [ ] `widgets/forms/_toggle.scss` — mix of `oklch()` literals and hex values — should use design tokens

## Dead Code / Commented-out Blocks

- [ ] `widgets/_card.scss:33,138-150` — large blocks of commented-out card styles
- [ ] `widgets/_buttons.scss:204-222` — commented-out button variants (success, danger, warning, info)
- [ ] `widgets/forms/_forms.scss:84` — `background-color: red;` debug code left in error message styling
- [ ] `themes/_index.scss:3` — `@forward "colors"` is commented out

## Accessibility

- [ ] Only 2 files use `:focus-visible` (`_buttons.scss`, `forms/_core-inputs.scss`). Other interactive components (modals, dropdowns, toggles, tabs) lack visible focus indicators.
- [ ] `widgets/_modal.scss` — `.close-modal` has no focus styles and no accessible label guidance
- [ ] `widgets/forms/_toggle.scss` — no `:focus-visible` ring, toggle relies purely on color change for state

## Typography Inconsistency

- [ ] `foundation/_typography.scss` — duplicate naming systems: both `xxl`/`xxxl` and `xl2`/`xl3` exist for the same sizes. Also has old `--font-size-*` variables alongside newer `--fs-*` aliases. These should be consolidated.
- [ ] `foundation/_typography.scss:74-76` — `--font-sans` has duplicate entries (`Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans` appears twice)

## CSS Distribution Size (1.4 MB compiled)

The compiled `dist/ntstyles.css` is 1.4 MB (1.27 MB minified). The breakdown:

| Section | Lines | ~Size | % |
|---------|-------|-------|---|
| Color palettes (Radix + custom) | 1–9,917 | 315 KB | 22% |
| Theme definitions (`themedefs/`) | 9,918–29,487 | 712 KB | 49% |
| Everything else (components, layout, forms, utils) | 29,488–44,593 | 431 KB | 30% |

The root cause is combinatorial explosion in `themedefs/_index.scss`: 33 base colors × 50+ semantic properties × light/dark × 11 themes = ~23,000 CSS custom properties. SCSS consumers have the same problem — Sass can't tree-shake CSS custom properties.

- [ ] **Split themes into separate CSS files** — ship only a default/core theme in `ntstyles.css`; offer each additional theme as `dist/themes/<name>.css`. Consumers opt in.
- [ ] **Split color palettes into per-color CSS files** — instead of all 33+ Radix palettes in the base CSS, ship `dist/colors/<color>.css`. Core file only includes palettes used by the default theme.
- [ ] **Drop Display P3 `@supports` blocks** — remove wide-gamut color definitions (~50 KB, easy win)
- [ ] **Provide lean SCSS entry points** — e.g. `main-core.scss` that excludes optional themes/colors, so SCSS consumers can also get smaller output

## Architecture / Organization

- [ ] `pagetypes/` directory has only an empty `_index.scss` — evaluate if this directory is needed
- [ ] `themes/` directory has 205 files (mostly radix color palettes) — consider if all radix color files are needed or if unused palettes can be pruned
- [ ] Border definitions split between `themes/_borders.scss` and layout — consolidate per the FIXME
- [ ] `themes/_colorscheme.scss` may belong in `atoms/` per the XXX comment

## Documentation

- [x] No SCSS documentation comments (`///` sassdoc style) on public mixins/functions in `atoms/` — **Fixed**: added SassDoc comments to `_mixins.scss`, `_contrast.scss`, `_fonts.scss`, `_raw-sizes.scss`. SassDoc configured and generating output.
- [ ] `foundation/_breakpoints.scss` is empty — breakpoint values must be defined elsewhere, but this file is confusing as a stub

---

## Feature: Theme Builder

### Overview

Create an interactive visual theme builder that lets users customize theme components with real-time preview and export their custom theme as a downloadable `.css` file.

### Requirements

- [ ] **Live preview panel** — shows styled components updating in real-time as the user adjusts values
- [ ] **Color system editor** — visual picker for all semantic color tokens (sentiment x usage x prominence), auto-generates the full palette from a few base colors
- [ ] **Typography editor** — font family selection, scale preview, heading/body size adjustments
- [ ] **Spacing/sizing editor** — visual adjustment of spacing scale, radius values, border widths
- [ ] **Component preview** — live rendering of buttons, forms, cards, tables, modals, etc. with the custom theme applied
- [ ] **Theme inheritance** — start from an existing theme (blue, finaut, survey, etc.) and customize from there
- [ ] **Export as CSS** — download a `.css` file containing CSS `@layer` declarations and custom properties that override ntstyles defaults
- [ ] **Import/restore** — ability to paste a previously exported CSS file to continue editing
- [ ] **Contrast checker** — real-time APCA/WCAG contrast validation as colors are changed (leverage existing `atoms/_contrast.scss` logic)
- [ ] **Responsive preview** — preview at different breakpoints

### Technical Approach

- Build as a new route in the SvelteKit preview app (e.g., `/theme-builder`)
- Use CSS custom properties for live updates (set values on a scoped container via JS)
- Export generates a standalone `.css` file with layered overrides:
  ```css
  @layer ntstyles-theme {
    :root {
      --primary-9: #...;
      --surface-1: #...;
      /* ... all overridden tokens ... */
    }
  }
  ```
- Leverage the existing `themes/themedefs/_make-theme.scss` structure to understand which tokens are required
- Use `colorjs.io` (already a dev dependency) for color space conversions and palette generation
