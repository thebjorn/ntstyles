<script lang="ts">
    let {
        value = 0,
        size = 20,
        color = 'var(--accent-11)',
        color_map,
        fill = 100,
        bg = 'var(--gray-3)',
        variant = 'circular',
    } = $props()

    // find the largest color from the color_map that is not greater than the value
    const find_color = (val: number, colors: Record<number, string>) => {
        if (!colors) return color;
        // looking at the keys of colors, find the largest key that is not greater than val
        const keys = Object.keys(colors).map(Number)
        const largest_key = keys.reduce((acc, key) => key > acc && key <= val ? key : acc, 0)
        return colors[largest_key]
    }

    const stroke_width = $derived(value >= fill ? '125px' : '60px')

    let colorval = $derived(find_color(value, color_map))
</script>

{#if variant === 'circular'}
    <svg width={size} height={size} viewBox="0 0 250 250"
        style:--done-value={value}
        style:--cap-type={size < 20 ? 'butt' : 'round'}
        style:--bg={bg}
        style:--stroke-width={stroke_width}
        class="circular-progress" class:complete={value >= 100}>
        <circle class="bg"></circle>
        <circle class="fg" style="stroke:{colorval}"></circle>
    </svg>
{:else if variant === 'linear'}
    <div class="linear-progress" style="height: 4px; width: 50px; background-color: {bg};">
        <div class="fg" style="width:{value}%; height: 100%; background-color:{colorval}"></div>
    </div>
{/if}


<style>
    .circular-progress {
        --size: 250px;
        --half-size: calc(var(--size) / 2);
        --stroke-width: var(--stroke-width, 60px);
        --radius: calc((var(--size) - var(--stroke-width)) / 2);
        --circumference: calc(var(--radius) * pi * 2);
        --dash: calc((var(--progress) * var(--circumference)) / 100);
        animation: progress-animation .5s linear 0s 1 forwards;
    }

    .circular-progress circle {
        cx: var(--half-size);
        cy: var(--half-size);
        r: var(--radius);
        stroke-width: var(--stroke-width);
        fill: none;
        stroke-linecap: var(--cap-type);
    }

    .circular-progress circle.bg {
        stroke: var(--bg);
    }

    .circular-progress circle.fg {
        transform: rotate(-90deg);
        transform-origin: var(--half-size) var(--half-size);
        stroke-dasharray: var(--dash) calc(var(--circumference) - var(--dash));
        transition: stroke-dasharray 0.3s linear 0s;
        stroke: var(--color-11);
    }

    @property --progress {
        syntax: "<number>";
        inherits: false;
        initial-value: 0;
    }

    @keyframes progress-animation {
        
        from {
            --progress: 0;
        }

        to {
            --progress: var(--done-value, 0);
        }
    }
</style>