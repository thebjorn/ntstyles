import * as light from './light.ts'

export const gray_color_names = [
    // grays
    'gray', 'mauve', 'slate', 'sage', 'olive', 'sand',
]

export const dark_color_names = [
    // white text
    'bronze', 'gold', 'brown', 'orange', 'tomato',
    'red', 'ruby', 'crimson', 'pink', 'plum',
    'purple', 'violet', 'iris', 'indigo', 'blue',
    'cyan', 'teal', 'jade', 'green', 'grass',
]

export const light_color_names = [
    // light text
    'sky', 'mint', 'lime', 'yellow', 'amber',
]

export const color_names = [
    ...gray_color_names,
    ...dark_color_names,
    ...light_color_names,
]

export const colors = Object.fromEntries(color_names.map(name => [name, light[name]]))

export const colors_p3 = Object.fromEntries(color_names.map(name => [name, light[name + 'P3']]))

export const colors_a = Object.fromEntries(color_names.map(name => [name, light[name + 'A']]))

export const colors_p3a = Object.fromEntries(color_names.map(name => [name, light[name + 'P3A']]))
