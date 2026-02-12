<script lang="ts">
    let { 
        font_family,
        theme,
        dark = false
    }: { font_family: string, theme: string, dark: boolean } = $props()
</script>

<div class="theme {dark ? 'dark' : 'light'}" data-theme={theme} style="font-family: {font_family};">

    <!-- <h3>Table</h3> -->

    <table class="my4">
        <thead>
            <tr>
                <th>header1</th>
                <th>header2</th>
                <th>header3</th>
                <th>header4</th>
                <th>header5</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>cell1</td>
                <td>cell2</td>
                <td>cell3</td>
                <td>cell4</td>
                <td>cell5</td>
            </tr>
            <tr>
                <td>cell1</td>
                <td>cell2</td>
                <td>cell3</td>
                <td>cell4</td>
                <td>cell5</td>
            </tr>
            <tr>
                <td>cell1</td>
                <td>cell2</td>
                <td>cell3</td>
                <td>cell4</td>
                <td>cell5</td>
            </tr>
        </tbody>
    </table>
        

    <!-- <h3>Buttons</h3> -->

    <div class="buttons my4">
        <button class="btn primary">Button</button>
        <button class="btn secondary">Button</button>
        <button class="btn tertiary">Button</button>
        <button class="btn disabled">Button</button>
        <button class="btn info">Button</button>
    </div>

    <!-- <h3>Inputs</h3> -->
        <form data-layout="stacked">
            <div class="form-field">
                <label for="input1">Input 1</label>
                <input type="text" id="input1" placeholder="Placeholder">
            </div>
            <div class="form-field">
                <label for="input2">Input 2</label>
                <input type="text" id="input2">
            </div>

            <button type="submit">Submit</button>
        </form>


    <!-- <div class="grid grid-2-auto g4">

        <form data-layout="stacked">
            <div class="form-field">
                <label for="input1">Input 1</label>
                <input type="text" id="input1" placeholder="Placeholder">
            </div>
            <div class="form-field">
                <label for="input2">Input 2</label>
                <input type="text" id="input2">
            </div>

            <button type="submit">Submit</button>
        </form>


        <form data-layout="rows">
            <div class="form-row">
                <div class="form-field">
                    <label>Email</label>
                    <input type="email">
                    <span>work email</span>
                </div>

                <div class="form-field">
                    <label>Password</label>
                    <input type="password">
                    <span>At least 12 characters</span>
                </div>  
            </div>

            <div class="form-row">
                <div class="form-field">
                    <label>Address</label>
                    <input type="text">
                    <span>Street address</span>
                </div>
            </div>

            <div class="form-field">
                <button type="submit">Submit</button>
            </div>
        </form>

    </div> -->

</div>