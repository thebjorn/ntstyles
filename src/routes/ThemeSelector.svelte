<script lang="ts">
    type Props = {
        class?: string
        style?: string
    }
    let {
        class: className = '',
        style = ''
    }: Props = $props()

    //
    // Theme and dark mode
    //
    let dark_mode = $state(typeof localStorage !== 'undefined' ? localStorage?.getItem('dark-mode') === 'true' : false)
    $effect(() => {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem('dark-mode', dark_mode ? 'true' : 'false')
        document.body.classList.toggle('dark', dark_mode)
        document.body.classList.toggle('light', !dark_mode)
    })

    let theme = $state(typeof localStorage !== 'undefined' ? localStorage?.getItem('theme') ?? 'doctheme' : 'doctheme')
    $effect(() => {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem('theme', theme)
        document.body.dataset.theme = theme
        document.cookie = `theme=${theme}-${dark_mode ? 'dark' : 'light'};path=/;max-age=31536000;SameSite=Strict;`
    })
</script>

<div class="theme-selector mr4 {className}" style={style}>
    <label class="lightswitch">
        <input type="checkbox" id="dark-mode-toggle" class="toggle" bind:checked={dark_mode}> 
        <span class="sm:hide">Dark mode</span>
    </label>

    <select bind:value={theme} class="sm:hide">
        <option value="doctheme">Doctheme</option>
        <option value="krible">Krible</option>
        <option value="survey">Survey</option>
        <option value="blue">Blue</option>
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
        <option value="pony2">Pink</option>
        <option value="linearb">Linear Blue</option>
    </select>

</div>

<style lang="scss">
    .theme-selector {
        display: inline-flex;
        flex-direction: row;
        gap: 2rem;
        align-items: center;
        // no wrap
        white-space: nowrap;
        padding: 0;
    }

    label {
        display: inline-flex;
        flex-direction: row;
        gap: .5rem;
        font-size: var(--fs-sm);
        align-items: center;
        // no wrap
        white-space: nowrap;
    }

    .toggle {
        background-color: white;
        --color-base-content: var(--yellow-11);
    }

    .toggle:checked { 
        background-color: black;
        --color-base-content: white; //var(--yellow-11);
    }
</style>
