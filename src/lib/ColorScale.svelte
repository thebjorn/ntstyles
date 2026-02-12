<script lang="ts">
    let {
        color,
    } = $props();
</script>

<table class="color-scale">
    <tbody>
        <tr>
            {#each Array(12).fill(0) as _, i}
                <td class="color-scale-item" 
                    style="background-color: var(--{color}-{i});"></td>
            {/each}
        </tr>
        <tr class="transparent-bg-image">
            {#each Array(12).fill(0) as _, i}
                <td class="color-scale-item" 
                    style="background-color: var(--{color}-a{i});"></td>
            {/each}
        </tr>
        <tr>
            {#each Array(12).fill(0) as _, i}
                <td class="color-num">{i}</td>
            {/each}
        </tr>
    </tbody>
</table>

<style>
    .color-scale {
        border-collapse: separate;
        border-spacing: var(--p1);
        
        td {
            border: none;
        }
    }

    .color-scale-item {
        width: var(--size-10);
        height: var(--size-10);
    }

    .color-num {
        /* background-image: none; */
        /* background-color: transparent; */
        text-align: center;
        font-size: var(--fs-sm);
        color: var(--gray-9);
    }

</style>

