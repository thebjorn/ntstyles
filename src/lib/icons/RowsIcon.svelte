<script lang="ts">
    let {
        size = 100,
        color = 'currentColor'
    } = $props()
    console.log("GridIcon", size, color)
</script>

<!--Original design: https://pro.fiverr.com/freelancers/raufnohani-->
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style=" width: {size}px; height: {size}px; color: {color};">
    <defs>
        <style>
            rect, line {
                fill: none;
                stroke: currentColor;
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
        <rect x="1.88" y="3.76" width="9.32" height="3.24"/>
        <rect x="14.47" y="3.76" width="7.65" height="3.24"/>
        <g>
            <rect x="1.88" y="10.38" width="5.42" height="3.24"/>
            <rect x="10.47" y="10.38" width="11.66" height="3.24"/>
        </g>
    </g>
    <rect x="1.88" y="17" width="9.32" height="3.24" rx="1.62" ry="1.62" class="submit"/>
</svg>


<style>
    svg {
        /* outline: 1px solid red; */
        display: inline;
    }
</style>
