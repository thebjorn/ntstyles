
/**
 * Checks if a line is empty.
 *
 * @param {string} line - The line to check.
 * @returns {boolean} - True if the line is empty, false otherwise.
 */
const empty_line = (line: string): boolean => line.trim() === '';

/**
 * Remove the first and last lines in an array if they are empty.
 */
const trim_lines = (lines: string[]) => {
    if (empty_line(lines[0])) lines.shift();
    if (empty_line(lines[lines.length - 1])) lines.pop();
    return lines;
}


/**
 * Find the smallest indentation in a list of lines.
 */
const find_indent = (lines: string[]) => {
    return lines
        .filter(line => line.trim() !== '')
        .map(line => {
            const m = line.match(/^\s*/)
            if (!m) return '';
            return m[0];
        })
        .reduce((acc, line) => line.length < acc.length ? line : acc, ' '.repeat(100));
}

/**
 * Removes the common indentation from a multi-line string.
 * This is a template string tag function.
 *
 * Usage:
 *
 * ```typescript
 * const txt = dedent`
 *     This is a test
 *     of the emergency
 *     broadcast system.
 * `;
 * console.log(txt);
 * ```
 */
export function dedent(input: TemplateStringsArray, ...values: any[]) {
    const txt = String.raw({ raw: input }, ...values)
    if (!txt) return '';
    const lines = trim_lines(txt.split('\n'))
    const indent = find_indent(lines);

    // replace the indentation
    const dedented = lines.map(line => line.replace(new RegExp(`^${indent}`), ''));
    return dedented.join('\n')
}
