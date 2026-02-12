<script>
    let color = $state("hsl(200, 50%, 50%)");
    let h = $state(288);
    let saturation = $state(25);
    let lightness = $state(18);
</script>


<div class="pb6">
    <header>
        <h1>Swatch 2D</h1>
    </header>

    <!-- <input type=color value="#6f35ba"/> -->

    <div class="swatch-2d">
        {#each Array.from({length:saturation}).map((_,i)=>i).map(i=>i*(100/saturation)) as s}
            <div class="swatch-2d-row">
                {#each Array.from({length:lightness}).map((_,j)=>j).map(j=>j*(100/lightness)) as l}
                    <div class="swatch-2d-cell" style:background-color={`hsl(${h}, ${s}%, ${l}%)`}>
                        <span class="swatch-2d-cell-label" class:black={l > 50}>
                            <!-- {`hsl(${h}, ${s}%, ${l}%)`} -->
                        </span>
                    </div>
                {/each}
            </div>
        {/each}
    </div>
</div>


<style>
    .swatch-2d {
        --size: 25px;
        width: 100%;
        display: flex;
        justify-content: center;
    }

    .swatch-2d-cell {
        width: var(--size);
        height: var(--size);
        margin: 10px;
    }

    .swatch-2d-cell-label {
        font-size: 0.5rem;
        line-height: 1;
        color: white;
    }

    .black {
        color: black;
    }
</style>
