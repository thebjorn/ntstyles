# styles library

This library contains the styles used in the project.

All exported styles are located in the `./src/scss` folder.

Files in `./src/routes` are used to display the theme preview pages.

## layers

- ntstyles-reset
- ntstyles-base
- ntstyles-theme
- ntstyles-forms
- ntstyles-layout
- ntstyles-colors
- ntstyles-utils

# directory structure

**NOTE:** this departs from the standard 7-1 pattern which seems a little fuzzy 
for entire design systems.

- atoms (not included in main.scss)
  - functions, mixins, sass variables
- foundation (boilerplate for starting a project)
  - reset
  - font definitions
  - design-tokens #export?
    - all available sizes/paddings/margins/borders (shouldn't be used directly)
  - "openprops"
- themes
  - theme defs
  - colors #defs
  - semantic colors #defs
  - data colors
  - text-level semantics (q, i, b, del, mark, abbr, h*n*, etc)
    - font-family, font-sizes, etc.
- layout
  - grid system
  - grouping content (br, hr, figure, p, ol, ul, pre, blockquote)
  - document sections (aside, address, header, section, nav, footer, hgroup, etc.)
  - embedding content (img, area, map, embed, param, source, iframe, canvas, video)
- widgets
  - buttons/cards/code
  - interactive elements (menu, command, summary, details)
  - context-menu
  - forms
  - table
  - list
- page-types
  - app, list, master-detail, ...?
  - header/footer
- utils
  - browser fixes, 
  - print, sr-only
- vendors
  - prism?, code?