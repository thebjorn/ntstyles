<script module>
    let counter = 0;
</script>
<script>
    let {
        class: className = '',
        style = '',
        direction = 'horizontal',
        initial = 50,
        source,
        implementation,
    } = $props()
    const myid = 'resizebox-' + counter++;

    let splitpanel;
    let size = $state()

    export function reset() {
        if (splitpanel) splitpanel.position = initial
    }

    // let expanded = $state(false)

    // const available_width = () => {
    //     const main_nav = 18 * 16 // 18rem (.content margin-left)
    //     const content_nav = 12.5 * 16 // 12.5rem (.content-nav width)
    //     const splitpanel_width = splitpanel.clientWidth

    //     const width = document.documentElement.clientWidth - main_nav - content_nav - splitpanel_width
    //     return [width * .47, width * .47]
    // }

    // function expand() {
    //     expanded = !expanded
    //     if (expanded) {
    //         const [left, right] = available_width()
    //         splitpanel.style.marginRight = `-${right}px`
    //         splitpanel.style.marginLeft = `-${left}px`

    //     } else {
    //         splitpanel.style.marginRight = '0px'
    //         splitpanel.style.marginLeft = '0px'
    //     }
    // }
</script>
<svelte:head>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.17.1/cdn/components/split-panel/split-panel.js"></script>
</svelte:head>


<sl-split-panel id={myid} class={className} bind:this={splitpanel}
        style="--divider-width: 16px;" position={initial}>

    <div slot="divider"><i class="fa-regular fa-grip-dots-vertical"></i></div>
    
    <div slot="start">
        {@render source?.()}
    </div>
    
    <div slot="end" class="relative">
        {@render implementation?.()}
    </div>
</sl-split-panel>
  