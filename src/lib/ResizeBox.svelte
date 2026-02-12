<script module>
    let counter = 0;
</script>
<script>
    let {
        class: className = '',
        style = '',
        direction = 'horizontal',
        initial = 75,
        children,
    } = $props()
    const myid = 'resizebox-' + counter++;

    let splitpanel;
    let size = $state()

    $effect(() => {
        splitpanel.position = initial;
    })

    const screen_sizes = {
        240: 'xxs',
        360: 'xs',
        640: 'sm',
        768: 'md',
        1024: 'lg',
        1440: 'xl',
        1536: 'xxl',
    }

    const container_sizes = {
        160: 'xs',
        320: 'sm',
        480: 'md',
        640: 'lg',
        850: 'xl',
        1060: 'xxl',
        1280: 'xxxl',
    }

    function get_screen_size() {
        for (const [key, value] of Object.entries(container_sizes)) {  
            if (size < key) return value;
        }
        return 'xxl'
    }
    let screen_size = $derived.by(get_screen_size)
    let expanded = $state(false)

    const available_width = () => {
        const main_nav = 18 * 16 // 18rem (.content margin-left)
        const content_nav = 12.5 * 16 // 12.5rem (.content-nav width)
        const splitpanel_width = splitpanel.clientWidth

        const width = document.documentElement.clientWidth - main_nav - content_nav - splitpanel_width
        return [width * .47, width * .47]
    }

    function expand() {
        expanded = !expanded
        if (expanded) {
            const [left, right] = available_width()
            splitpanel.style.marginRight = `-${right}px`
            splitpanel.style.marginLeft = `-${left}px`

        } else {
            splitpanel.style.marginRight = '0px'
            splitpanel.style.marginLeft = '0px'
        }
    }
</script>
<svelte:head>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.17.1/cdn/components/split-panel/split-panel.js"></script>
</svelte:head>


<sl-split-panel id={myid} class={className}
        style="--divider-width: 10px;" position="50" 
        bind:this={splitpanel}>
    <div slot="divider"><i class="fa-regular fa-grip-dots-vertical"></i></div>
    <div slot="start" class="bordered" bind:clientWidth={size}
         style="container-type: inline-size; height: 200px; background: var(--accent-bg); display: flex; width: 100%; align-items: center; justify-content: center; overflow: hidden;" >
        {@render children?.()}
    </div>
    <div slot="end" class="bordered relative"
         style="height: 200px; background: var(--accent-bg-subtle); display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden;" >
        
        <!-- make the splitpanel fill the entire page width-->
        <button class="ghost btn sm absolute" style="top: 0.5rem; right: 0.5rem;"
            onclick={expand}>
            <i class="fa-solid fa-arrows-left-right-to-line"></i>
            <span class="sr-only">Expand</span>
        </button>
        
         <div>Size of other side:<br></div>
        <div class="">{size} <small>({screen_size})</small></div>
    </div>
</sl-split-panel>
  