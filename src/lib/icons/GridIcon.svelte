<script lang="ts">
    let {
        size = 100,
        color = 'currentColor'
    } = $props()
</script>


<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="width: {size}px; height: {size}px; color: {color};">
    <defs>
        <style>
            rect, line {
                fill: none;
                stroke: currentcolor;
                stroke-linecap: round;
                stroke-linejoin: round;
                stroke-width: 1.5px;
            }

            .submit {
                stroke-width: .75px;
                fill: var(--submit-color, var(--primary-9, #4EC244));
            }
        </style>
    </defs>
    <g>
        <g>
            <rect x="7.86" y="3.75" width="14.53" height="3.24"/>
            <line x1="4.57" y1="5.37" x2="1.62" y2="5.37"/>
        </g>
        <g>
            <rect x="7.86" y="10.56" width="14.53" height="3.24"/>
            <line x1="4.57" y1="12.18" x2="1.62" y2="12.18"/>
        </g>
    </g>
    <rect x="7.86" y="17.72" width="9.32" height="3.24" rx="1.62" ry="1.62" class="submit"/>
</svg>


<style>
    svg {
        /* outline: 1px solid red; */
        display: inline;
    }
</style>
