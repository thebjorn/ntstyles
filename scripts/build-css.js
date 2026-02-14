import { execSync } from 'child_process'
import { mkdirSync, existsSync } from 'fs'

const dirs = ['dist', 'dist/themes', 'dist/colors']
for (const dir of dirs) {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
}

function compile_scss(input, output) {
    console.log(`  ${input} -> ${output}`)
    execSync(`sass ${input} ${output} --style=expanded --source-map`, { stdio: 'inherit' })
    const min_output = output.replace('.css', '.min.css')
    execSync(`sass ${input} ${min_output} --style=compressed --source-map`, { stdio: 'inherit' })
}

console.log('Building full CSS...')
compile_scss('src/scss/main.scss', 'dist/ntstyles.css')

console.log('Building core CSS...')
compile_scss('src/scss/main-core.scss', 'dist/ntstyles-core.css')

const themes = ['pony2', 'yellow', 'blue', 'red', 'krible', 'ykrible', 'green', 'survey', 'finaut', 'linearb', 'doctheme']
console.log('Building theme CSS files...')
for (const theme of themes) {
    compile_scss(`src/scss/entries/theme-${theme}.scss`, `dist/themes/${theme}.css`)
}

const brands = ['krible', 'runner', 'finaut']
console.log('Building brand color CSS files...')
for (const brand of brands) {
    compile_scss(`src/scss/entries/colors-${brand}.scss`, `dist/colors/${brand}.css`)
}

console.log('CSS build complete.')
