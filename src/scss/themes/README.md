# Themes

On large sites and applications, it is not unusual to have different themes. There are certainly different ways of
dealing with themes but I personally like having them all in a `themes/` folder.

*Note — This is very project-specific and is likely to be non-existent on many projects.*

Reference: [Sass Guidelines](https://sass-guidelin.es/) > [Architecture](https://sass-guidelin.es/#architecture) > [Themes folder](https://sass-guidelin.es/#themes-folder)

  - theme defs
  - colors #defs
  - semantic colors #defs
  - data colors
  - text-level semantics (q, i, b, del, mark, abbr, h*n*, etc)
    - font-family, font-sizes, etc.


## Semantic colors

- sentiment
  - default: neutral palette 
  - success: green palette
  - warning: orange palette
  - danger: red palette
  - upsell
  - beta
- usage
  - background
  - text
  - icon
  - border
- prominence
  - default
  - weak
  - medium
  - strong
- interaction
  - default
  - hover
  - active
  - disabled

### semantic design token names

From the above, semantic design token names can be constructed:

    sentiment-usage-prominence-interaction

e.g. the hover state of a selected toggle button `<SelectedToggleButton .../>`:

    selected-text-default-hover

**Note:** remove any defaults:

    selected-text-hover

### **Important!**

#### **Do** 

Use semantic colours for backgrounds, accents or icons only. 
Use our standard text colour for text.

#### **Don't**

Do not use decorative colours when there is a semantic colour designed 
for your context.
Do not use semantic colours in decorative capacity.

## Dark mode
from: https://dev.to/ynab/a-semantic-color-system-the-theory-hk7

There are some colors should get darker in dark mode (think background) 
and some colors that should get lighter in dark mode (think labels and accents). 