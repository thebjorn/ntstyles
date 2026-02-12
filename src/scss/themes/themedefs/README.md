# Creating a new theme

## Colors

The radix color scheme has 12 shades of a color, divided into 5 groups (background, components, borders, solids, and text).

Designers will not define all 12 shades, but will define the main color and perhaps a few shades. You will need to plot these into the 12-color scale.

In this example, the designer has defined the following text and background colors:
```css
    text: #1b1212 (dark gray)
    background: #ffffff (white)
    contrast: #8ffdd4 (light green)
```
and the following shades of the main color:
```css
    main (10%): #e6eced
    main (20%): #ccd9dc
    main (80%): #346672
    main (100%): #01404F
```


<div style="background-color: #e6eced ; width:200px; display:inline-block;  padding: 10px;">
    <h1>10% = #e6eced</h1>
</div>

<div style="background-color: #ccd9dc ;  width:200px; display:inline-block; padding: 10px;">
    <h1>20% = #ccd9dc</h1>
</div>

<div style="background-color: #346672 ; width:200px; display:inline-block; padding: 10px;">
    <h1 style="color: white !important;font-weight:500">80% = #346672</h1>
</div>
<div style="background-color: #01404f ;  width:200px; display:inline-block; padding: 10px;">
    <h1 style="color: white !important;font-weight:500">100% = #01404f</h1>
</div>


```
80 - 100 = dE 12.79
```

### Radix UI has a tool to generate the shades of a color

- head over to https://www.radix-ui.com/colors/custom and enter the main color
- copy all the shades (you'll have to do it separately for dark mode...)

The result will have the 9-color mapped to the input color you enter:
```scss
:root, .light, .light-theme {
  --blue-1: #f9fdff;
  --blue-2: #f1fafe;
  --blue-3: #dcf7ff;
  --blue-4: #c7f1ff;
  --blue-5: #b2e8fa;
  --blue-6: #99ddf3;
  --blue-7: #76cee9;
  --blue-8: #5cb5cf;
  --blue-9: #01404f;  // main / input color
  --blue-10: #1b5262;
  --blue-11: #147a93;
  --blue-12: #003e4d;
  ...
}
```

<table>
<tr>
<td colspan="2">background</td>
<td width="2px"></td>
<td colspan="3">components</td>
<td></td>
<td colspan="3">borders</td>
<td></td>
<td colspan="2">solids</td>
<td></td>
<td colspan="2">text</td>
</tr>
<tr>
<td style="background-color: #f9fdff ; width:70px; height:70px;">1</td>
<td style="background-color: #f1fafe ; width:70px; height:70px;">2</td>
<td></td>
<td style="background-color: #dcf7ff ; width:70px; height:70px;">3</td>
<td style="background-color: #c7f1ff ; width:70px; height:70px;">4</td>
<td style="background-color: #b2e8fa ; width:70px; height:70px;">5</td>
<td></td>
<td style="background-color: #99ddf3 ; width:70px; height:70px;">6</td>
<td style="background-color: #76cee9 ; width:70px; height:70px;">7</td>
<td style="background-color: #5cb5cf ; width:70px; height:70px;">8</td>
<td></td>
<td style="background-color: #01404f ; width:70px; height:70px;color:white;">9</td>
<td style="background-color: #1b5262 ; width:70px; height:70px;color:white;">10</td>
<td></td>
<td style="background-color: #147a93 ; width:70px; height:70px;color:white;">11</td>
<td style="background-color: #003e4d ; width:70px; height:70px;color:white;">12</td>
</tr>
</table>

switch out the colors and rename the variables to be unique:

```scss
:root, .light, .light-theme {
  --runner-blue-1: #ffffff;    // designer background
  --runner-blue-2: #f3f6f6;
  --runner-blue-3: #e6eced;    // designer 10%
  --runner-blue-4: #dbe6e9;
  --runner-blue-5: #ccd9dc;    // designer 20%
  --runner-blue-6: #9ab3b9;
  --runner-blue-7: #346672;    // designer 80%
  --runner-blue-8: #1a5361;
  --runner-blue-9: #01404f;    // designer 100%
  --runner-blue-10: #013a47;
  --runner-blue-11: #01333f;
  --runner-blue-12: #1b1212;    // designer text
}
```

<table style="border: 1px solid #000;font-size:12px;">
<tr>
<td colspan="2">background</td>
<td width="2px"></td>
<td colspan="3">components</td>
<td></td>
<td colspan="3">borders</td>
<td></td>
<td colspan="2">solids</td>
<td></td>
<td colspan="2">text</td>
</tr>
<tr>
<td style="background-color: #ffffff ; width:70px; height:70px;">1 designer background</td>
<td style="background-color: #f3f6f6 ; width:70px; height:70px;">2</td>
<td></td>
<td style="background-color: #e6eced ; width:70px; height:70px;">3 designer 10%</td>
<td style="background-color: #dbe6e9 ; width:70px; height:70px;">4</td>
<td style="background-color: #ccd9dc ; width:70px; height:70px;">5 designer 20%</td>
<td></td>
<td style="background-color: #9ab3b9 ; width:70px; height:70px;">6</td>
<td style="background-color: #346672 ; width:70px; height:70px;color:white;">7 designer 80%</td>
<td style="background-color: #1a5361 ; width:70px; height:70px;color:white;">8 90%</td>
<td></td>
<td style="background-color: #01404f ; width:70px; height:70px;color:white;">9 designer 100%</td>
<td style="background-color: #013a47 ; width:70px; height:70px;color:white;">10</td>
<td></td>
<td style="background-color: #01333f ; width:70px; height:70px;color:white;">11</td>
<td style="background-color: #1b1212 ; width:70px; height:70px;color:white;">12 designer text</td>
</tr>
</table>


### 2. create a new theme

- create a new file in the themedefs folder
- name it after the theme, e.g. `_survey.scss`
- add the following code:



The following semantic colors are also defined:
```css
    success-text: #144d2b (dark green)
    success-background: #d2ffe4 (light green)
    success-graphic: #147b2f (dark green)

    error-text: #ad0028 (dark red)
    error-background: #ffb7c8 (light red)
    error-graphic: #c60028 (dark red)
```


### Main

