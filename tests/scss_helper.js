import path from 'path'
import { runSass } from 'sass-true'
import { describe, it } from 'vitest'

const scss_path = path.resolve('src/scss')

export function run_scss_tests(file) {
    runSass({ describe, it }, file, {
        loadPaths: [scss_path, path.join(scss_path, 'atoms')],
    })
}
