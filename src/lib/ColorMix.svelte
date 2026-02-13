<!-- 
@component ColorMix
 
**Usage:** create `steps` (default 12) colors from dark to light, through 
color - which will be the `at`th (default 9th) color.

```html
<ColorMix color="blue" at={9} steps={12} light="blue-1" dark="blue-12" />
```

-->
<script lang="ts">
    type Props = {
        color: string;
        at?: number;
        steps?: number;
        light: string;
        dark: string;
        fn?: 'radix' | 'linear';
    }

    let {
        color,
        at = 9,
        steps = 12,
        light,
        dark,
        fn = 'radix',
    }: Props = $props();

    const radix_fn = (n: number) => {
        if (n <= 9) {
            return Math.round(0.11* Math.pow(n, 3.01) + 0.05*Math.pow(n,2.1)+0.95*Math.min(5, n-2))
        } else {
            return -1 * (-200 + Math.round(0.11* Math.pow(n, 3.11) - 0.15*Math.pow(n,2.55)+Math.pow(n, 1.4)))
        }
    }

    const linear_fn = (n: number) => {
        const val = 100 / (steps - at)/2 * n
        if (n === at) return 100
        if (n <= 1) return 0
        if (n < at) {
            const lowsteps = at
            const cur = 100 / lowsteps * n
            return Math.round(cur)
        } else {
            const highsteps = steps - at
            const cur = 100 / highsteps * (n - at - 1)
            return Math.round(100 - cur)
        }
    }

    // for (let i = 0; i < steps; i++) {
    //     console.log('linear_fn', i, linear_fn(i))
    // }

    const mixfn = $derived({
        'radix': radix_fn,
        'linear': linear_fn,
    }[fn])

    type Color = {
        num: number;
        color1: string;
        mix?: number;
        color2?: string;
        text?: string;
    }
    const get_colors = () => {
        const colors: Color[] = [{
            num: 1,
            color1: light,
            mix: 100,
            color2: light,
            text: 'black',
        }]

        for (let i = 2; i < at; i++) {
            const mix = mixfn(i);
            colors.push({
                num: i,
                color1: color,
                mix: mix,
                color2: light,
                text: 'black',
            })
        }
        colors.push({
            num: at,
            color1: color,
            mix: 100,
            color2: color,
            text: 'black',
        })
        for (let i = at+1; i < steps; i++) {
            const mix = mixfn(i);
            colors.push({
                num: i,
                color1: color,
                mix: mix,
                color2: dark,
                text: 'white',
            })
        }
        colors.push({
            num: steps,
            color1: dark,
            mix: 100,
            color2: light,
            text: 'white',
        })
        colors.sort((a, b) => a.num - b.num).reverse()
        return colors
    }
</script>

<!-- <pre>{JSON.stringify(get_colors(), null, 2)}</pre> -->
<div class="flex g3" style="--light: {light}; --dark: {dark};">

    {#each get_colors() as color}
        <div class="bordered box p4" 
            style="background-color: color-mix(in srgb, {color.color1} {color.mix}%, {color.color2}); color: {color.text};">
            {color.num} / {color.mix}
        </div>
    {/each}
</div>


<style>
    .box {
        --size: 105px;
        width: var(--size);
        height: var(--size);
        background-color: var(--color);
    }
</style>
