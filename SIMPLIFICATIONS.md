# SIMPLIFICATIONS — src/scss/

Opportunities to simplify the SCSS codebase, organized by category and priority.

---

## 1. Dead Code & Empty Files

The single biggest win — removing code that does nothing.

### Entirely commented-out / empty files (safe to delete)

| File | Lines | Notes |
|------|-------|-------|
| `themes/_primary-secondary.scss` | ~20 | 100% commented out |
| `themes/themedefs/_theme-functions.scss` | ~526 | 100% commented out |
| `foundation/_breakpoints.scss` | 0 | Empty stub, still imported |
| `pagetypes/_index.scss` | 0 | Empty stub, still imported |
| `widgets/_animations.scss` | 0 | Empty stub |
| `widgets/_border-ants.scss` | 0 | Empty stub |
| `foundation/_misc.scss` | ~20 | Header says "silly stuff to be deleted..." |
| `utils/_loading.scss` | — | FIXME says "remove (use `<LoadingAnimation>` instead)" |

### Large commented-out blocks inside otherwise active files

| File | Lines | What |
|------|-------|------|
| `widgets/_card.scss` | ~24–393 | ~370 lines of old Bootstrap-style card mixins |
| `widgets/forms/_forms.scss` | ~109–206 | ~100 lines of old form-grid layout |
| `themes/colors/_colors.scss` | ~35–176 | ~140 lines of manual color definitions |
| `themes/_data-colors.scss` | ~35–71 | Old CSS variable definitions |
| `themes/_semantic-colors.scss` | ~80–114 | Commented-out mapping loops |
| `themes/themedefs/_pony2.scss` | ~94–187 | Legacy theme config |
| `themes/themedefs/_blue.scss` | ~102–139 | Legacy theme config |
| `widgets/_buttons.scss` | ~204–222 | Old button variants |
| `atoms/_color-names.scss` | ~35–117 | 65 lines of commented-out color defs; `$defined-colors` list likely unused |

### Debug / leftover code

| File | Line | What |
|------|------|------|
| `widgets/forms/_forms.scss` | 84 | `background-color: red;` left in error styles |
| `widgets/forms/_form-layout.scss` | 74 | `var(--orange-9)` — test/debug color |

---

## 2. Duplicate Definitions

Variables and properties defined in multiple places with overlapping or identical values.

### Font sizes — triple definition

- `foundation/_design-tokens.scss:15–18` defines `--font-size-xs` through `--font-size-xl`
- `foundation/_typography.scss:135–139` redefines the same variables with the same values
- `foundation/_typography.scss:30–46` defines a *third* system via `$font-sizes` Sass map (`--fs-*`)

**Suggestion:** Pick one source of truth — either the design tokens or the typography file — and delete the other.

### Font weight — triple definition

- `foundation/_design-tokens.scss:45–53` defines `--font-weight-thin` through `--font-weight-black`
- `foundation/_typography.scss:82–85` redefines the same in a `:root` block
- `foundation/_typography.scss:192–194` redefines them *again* in another `:root` block

### Line height — dual definition

- `foundation/_design-tokens.scss:30–43` defines `--line-height-3` through `--line-height-10` plus named variants
- `foundation/_typography.scss:55–68` redefines overlapping named variants in `$line-heights` map

### Border radius — two naming conventions

- `foundation/_design-tokens.scss:93–101` defines `--border-radius-*`
- `foundation/_radius.scss:6–8` defines `--radius-*` from the atoms `$radius` map

These are two parallel naming schemes for the same concept.

### Flex/grid alignment — defined twice

- `layout/_layout-tokens.scss:27–62` defines `.justify-start`, `.justify-center`, `.align-center`, etc.
- `layout/_columns.scss:258–320` redefines the same classes

Worse, they use different values — `start` vs `flex-start` — creating inconsistency.

### Mixins — duplicated file

- `atoms/_mixins.scss` and `atoms/export-mixins.scss` contain the same `mq()`, `mq-max()`, `cq()`, `cq-max()` mixins
- `export-mixins.scss` exists for external consumers, but the code is copy-pasted rather than shared

**Suggestion:** Have `export-mixins.scss` forward from `_mixins.scss` instead of duplicating.

### Media query mixin — inconsistent usage

- `layout/_columns.scss` defines its own `media-breakpoint-up()` mixin instead of using `atoms/_mixins.scss`'s `mq()` like the rest of the codebase

### Duplicate font stack

- `atoms/_fonts.scss:66` — `$font-sans` has the fallback list `Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif` duplicated within itself

---

## 3. Redundant Utility Class Names

Multiple class names mapping to the same CSS property/value.

In `layout/_layout-tokens.scss`:

| Classes (all equivalent) | Property |
|--------------------------|----------|
| `.justify-start`, `.x-start`, `.flex-xstart`, `.flex-left` | `justify-content: start/flex-start` |
| `.justify-center`, `.x-center`, `.flex-xcenter` | `justify-content: center` |
| `.align-center`, `.y-center`, `.flex-ycenter` | `align-items: center` |
| `.justify-between`, `.x-between`, `.x-space-between` | `justify-content: space-between` |

**Suggestion:** Pick one naming convention and deprecate the others. The short `.x-*`/`.y-*` aliases or the explicit `.justify-*`/`.align-*` names — not both.

---

## 4. CSS Bloat — Generated Utility Classes

Loops that generate large amounts of CSS, much of which is likely unused.

### `layout/_block-sizes.scss` — ~200+ size classes

```scss
@for $i from 1 through 20 {
    .w-#{$i}  { ... }   .h-#{$i}  { ... }
    .ww-#{$i} { ... }   .hh-#{$i} { ... }
    .W-#{$i}  { ... }   .H-#{$i}  { ... }
    .WW-#{$i} { ... }   .HH-#{$i} { ... }
}
```

8 class patterns x 20 iterations = 160 classes, plus 60 `.space-x-*`/`.space-y-*` classes (1–30).

### `layout/_columns.scss` — ~300+ column/grid classes

- 12 base `.col-*` classes
- 5 breakpoints x 12 columns x 3 variants = 180 responsive column classes
- 60+ offset classes
- 30+ row-cols variants
- 30+ order utilities

### `foundation/_transitions.scss` — 50+ easing definitions

Large `linear()` functions with 30+ waypoints for spring/bounce easings. Likely only a handful are used.

### `foundation/_gradients.scss` — 30 gradient definitions + 60 utility classes

Repetitive pattern that could use a mixin.

**Suggestion:** Audit actual usage (e.g. with PurgeCSS or a grep across consuming projects) and trim unused variants. Consider a CSS Custom Property approach for spacing/sizing instead of generating every combination.

---

## 5. `!important` That Could Be Avoided

| File | Lines | What |
|------|-------|------|
| `layout/_layout-tokens.scss` | 128–160 | 12 instances in `.divide-x-*`/`.divide-y-*` and display utilities — could use `@layer` specificity instead |
| `widgets/_dropdown-menu.scss` | 41, 43, 50 | Padding, border, text-align |
| `widgets/_buttons.scss` | 332 | `text-decoration: none` |
| `widgets/forms/_form-core.scss` | 78–79 | `display`/`width` |
| `widgets/forms/_form-layout.scss` | 70, 73 | `height`/`padding` |
| `themes/_borders.scss` | 48, 54 | Border color |

The project already uses `@layer` — these could rely on layer ordering instead of `!important`.

---

## 6. Hardcoded Colors

Component files using raw hex/named colors instead of CSS variables or design tokens.

| File | Values |
|------|--------|
| `widgets/_talk-bubbles.scss` | `#fff`, `#248bf5`, `#e5e5ea`, `#000` |
| `widgets/_kbd.scss:2` | `#aaa` |
| `widgets/forms/_forms.scss:36–37,50` | `#848484`, `#fff` |
| `widgets/forms/_toggle.scss` | Mix of `oklch()` literals and hex |
| `widgets/_indicators.scss:17–18` | `white`, `black` |
| `widgets/_solid-backgrounds.scss:12` | `#666` |

---

## 7. Patterns That Could Be Simplified

### `atoms/_contrast.scss` — two near-identical functions

`recommend-text-color()` and `recommend-text-color-safe()` share ~70% of their code. A single function with a `$safe: false` parameter could replace both.

### `themes/themedefs/_shared.scss:101–183` — duplicated loops

Two nearly identical `@each`/`@for` loops for `.dark[data-reverse-color]` and `[data-accent-color]` that manually iterate indices 1–12. Should be a single mixin called twice.

### `themes/themedefs/_make-theme.scss:354–370` — gradient defaults

Same pattern repeated 6 times. Should be a loop.

### `themes/_defaults.scss:38–43` — gradient utility classes

`.gradient-theme-1` through `.gradient-theme-6` repeat an identical pattern. Should be a loop.

### `widgets/_label.scss:74–94` — transition properties

Three near-identical `transition-property` blocks with duplicated values.

### `foundation/_spacing.scss:43–127` — multiple loops over same map

5 separate `@each` loops iterating over `$padding`. Could consolidate.

### `foundation/_colors.scss:5–17` — double loop

First loop iterates `$defined-colors`, second manually defines the same colors. Unclear if both are needed.

---

## 8. Structural / Organizational Issues

### Directory structure

- **`pagetypes/`** — contains only an empty `_index.scss` and a README. Either populate or remove.
- **`radix-colors/krible/`** — raw source SCSS files (18 files) sit alongside the processed `_krible-*.scss` partials in the parent directory. These source files should live outside `src/scss/` or in a `scripts/` folder.
- **`radix-colors/`** also contains `index.js`, `index.mjs`, `find-text-colors.js`, `package.json`, `colors.png` — tooling artifacts mixed with SCSS source.
- **`themes/_colorscheme.scss`** — only 3 lines, has a FIXME asking if it belongs in `atoms/` instead.
- **`themes/_borders.scss`** — has FIXME notes saying border defs are scattered and some belong in `layout/`.

### Naming inconsistency in sizes

- `foundation/_design-tokens.scss` uses `--size-*`
- `foundation/_sizes.scss` uses `--size-fluid-*`, `--size-content-*`
- `foundation/_spacing.scss` uses `--p*`, `--m*`, `--g*`
- `atoms/_raw-sizes.scss` has `$padding`, `$margin`, `$gaps` — three maps with identical key-value pairs

These could be unified into a single spacing scale.

### Typography naming

Both `xxl`/`xxxl` and `xl2`/`xl3` naming exist for the same sizes. Old `--font-size-*` variables alongside newer `--fs-*` aliases.

### Z-index

`atoms/_variables.scss` has `"dialog": 9999` and `"important": 9999` — same value, unclear distinction. Mixed string/number keys.

---

## 9. Possible Bug

- `foundation/_animations.scss:50` — `.zoom` class references `var(--animation--zoom)` (double dash) but the variable is defined as `--animation-zoom` (single dash) on line 25.

---

## Summary by Priority

### Quick wins (delete dead code)
1. Delete the 6 empty/fully-commented files
2. Remove commented-out blocks (~800+ lines across 9 files)
3. Remove debug code (`background-color: red`, `var(--orange-9)`)

### Medium effort (consolidate duplicates)
4. Unify font-size, font-weight, and line-height to one source of truth
5. Merge or forward `export-mixins.scss` from `_mixins.scss`
6. Consolidate flex/grid alignment classes between `_layout-tokens.scss` and `_columns.scss`
7. Pick one border-radius naming convention
8. Fix the `--animation--zoom` typo

### Larger effort (reduce bloat & restructure)
9. Audit utility class usage and trim unused generated CSS
10. Refactor repetitive loop patterns into reusable mixins
11. Consolidate the spacing/sizing variable systems
12. Move tooling files out of `radix-colors/`
13. Replace `!important` with `@layer` specificity where possible
14. Replace hardcoded colors with design tokens
