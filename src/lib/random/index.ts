
/**
 * 
 * Yet another chaotic PRNG, the sfc stands for "Small Fast Counter". It is 
 * part of the PracRand PRNG test suite. It passes PractRand, as well as 
 * Crush/BigCrush (TestU01). Also one of the fastest.

 * @license LICENSE: Public Domain / MIT
 * @see https://github.com/bryc/code/blob/master/jshash/PRNGs.md
 * 
 * state-size: 128-bit
 */
function sfc32(a: number, b: number, c: number, d: number) {
    return function () {
        a |= 0; b |= 0; c |= 0; d |= 0
        var t = (a + b | 0) + d | 0
        d = d + 1 | 0
        a = b ^ b >>> 9
        b = c + (c << 3) | 0
        c = c << 21 | c >>> 11
        c = c + t | 0
        return (t >>> 0) / 4294967296
    }
}

/**
 * Create a new random number generator with a given (single) seed.
 */
export function create_rng(seed: number) {
    if (seed > 4156642387) {
        seed = seed % 4156642387
    }
    return sfc32(
        // four 32-bit seeds (they're prime numbers)
        2601982343,
        4156642387 - seed,
        2619440297,
        2189121113
    )
}

/**
 * The default random, returns a number between 0 and 1.
 */
export const random = create_rng(0)

/**
 * Return a random integer between min and max.
 * (can be called with only the max value, in which case min is 0)
 */
export function randint(min: number, max?: number) {
    if (max === undefined) {
        max = min
        min = 0
    }
    return Math.floor(random() * (max - min + 1)) + min
}

/**
 * Return a random float between min and max.
 * (can be called with only the max value, in which case min is 0)
 */
export function randfloat(min: number, max?: number) {
    if (max === undefined) {
        max = min
        min = 0
    }
    return random() * (max - min) + min
}


/**
 * Return a random boolean.
 */
export function randbool() {
    return random() < 0.5
}


/**
 * Return a random element from an array.
 */
export function randchoice<T>(arr: T[]) {
    return arr[randint(arr.length - 1)]
}

/**
 * Fisher-Yates (in-place) shuffle
 * @see https://bost.ocks.org/mike/shuffle/
 */
function shuffle<T>(array: T[]) {
    var m = array.length, t, i

    // While there remain elements to shuffle…
    while (m) {

        // Pick a remaining element…
        i = Math.floor(Math.random() * m--)

        // And swap it with the current element.
        t = array[m]
        array[m] = array[i]
        array[i] = t
    }

    return array
}

/**
 * Return a shuffled copy of an array.
 */
export function to_shuffled<T>(arr: T[]) {
    return shuffle([...arr])
}

/**
 * Return `k` random elements from an array.
 */
export function randchoices<T>(arr: T[], k: number) {
    return to_shuffled(arr).slice(0, k)
}



