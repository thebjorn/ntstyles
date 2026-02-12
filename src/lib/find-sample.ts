
export const find_sample = (txt: string, label: string) => {
    const lines = txt.split('\n')
    let lineno = 0
    while (lineno < lines.length) {
        if (lines[lineno].includes(`find_sample(raw_self, '${label}')`)) {
            break
        }
        lineno++
    }
    const start = lineno
    while (lineno < lines.length) {
        if (lines[lineno].includes('</CodeExample>')) {
            break
        }
        lineno++
    }
    const result = lines.slice(start+1, lineno).join('\n').replace('\n', '')
    // console.log(result)
    return result
}