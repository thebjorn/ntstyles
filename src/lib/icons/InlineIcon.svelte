<script lang="ts">
    let {
        size = 100,
        color = 'currentColor'
    } = $props()
</script>

<!--Original design: https://pro.fiverr.com/freelancers/raufnohani-->
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style=" width: {size}px; height: {size}px; color: {color};">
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
    <rect x="1.05" y="10.38" width="5.67" height="3.24"/>
    <rect x="9.17" y="10.38" width="5.67" height="3.24"/>
    <rect x="17.28" y="10" width="5.67" height="3.99" rx="1.62" ry="1.62" class="submit"/>
</svg>



<style>
    svg {
        /* outline: 1px solid red; */
        display: inline;
    }
</style>
