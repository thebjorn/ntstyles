
export const slugify = (...args: string[]): string => args
    .join(' ')
    .toLowerCase()
    .replace(/\s/g, '-')
    .replace(/[^a-z0-9-]/g, '')


export function de_scss(obj: Record<string, any>) {
    const result: Record<string, any> = {}
    for (const key in obj) {
        if (key.startsWith('\\$')) {
            result[key.replace('\\$', '').replace('__', '.')] = obj[key]
        } else {
            result[key] = obj[key]
        }
    }
    return result
}

/**
 * Convert an object with dotted keys to an object with nested keys
 * @param obj - The object to convert
 * @returns The converted object
 */
export function dotted_to_object(obj: Record<string, any>) {
    const result: object = {}
    for (const key in obj) {
        const value = obj[key]
        const parts = key.split('.')
        let current = result
        // Traverse until the second-to-last part
        for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i]
            if (typeof current[part] !== 'object' && current[part] !== undefined) {
                throw new Error(`
                    Invalid key: 
                    Trying to insert {${key}: ${value}}
                    into result = ${JSON.stringify(result)}
                    and result[${part}] = ${JSON.stringify(result[part])}
                    which is not an object it is ${typeof result[part]}
                `)
            }
            if (!current[part]) {
                current[part] = {}
            }
            current = current[part]
        }
        // Set the value at the last part
        current[parts[parts.length - 1]] = value
    }
    return result
}    