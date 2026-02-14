<script lang="ts">
	import { generate_custom_scale, generate_custom_gray_scale } from './generate-custom-palette';

	let {
		onregister,
		onremove,
		saved_names = [],
	}: {
		onregister: (name: string, accent_steps: string[], gray_steps: string[]) => void;
		onremove: (name: string) => void;
		saved_names: string[];
	} = $props();

	let accent_hex = $state('#3b82f6');
	let gray_hex = $state('#8b8d98');
	let background_hex = $state('#ffffff');
	let palette_name = $state('');
	let error_msg = $state('');
	let generating = $state(false);

	let accent_steps = $state<string[]>(Array(12).fill('#888888'));
	let gray_steps = $state<string[]>(Array(12).fill('#888888'));

	const step_labels = ['Bg', 'Bg', 'Comp', 'Comp', 'Comp', 'Bdr', 'Bdr', 'Bdr', 'Solid', 'Solid', 'Text', 'Text'];

	function regenerate() {
		generating = true;
		try {
			accent_steps = generate_custom_scale(accent_hex, background_hex);
			gray_steps = generate_custom_gray_scale(gray_hex, background_hex);
		} catch (e) {
			console.error('Palette generation error:', e);
		}
		generating = false;
	}

	// Regenerate on any input change
	$effect(() => {
		// Touch reactive deps
		void accent_hex;
		void gray_hex;
		void background_hex;
		regenerate();
	});

	function handle_save() {
		error_msg = '';
		const name = palette_name.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
		if (!name) {
			error_msg = 'Enter a valid name (a-z, 0-9, -, _)';
			return;
		}
		if (saved_names.includes(name)) {
			error_msg = `"${name}" already exists`;
			return;
		}
		onregister(name, accent_steps, gray_steps);
		palette_name = '';
	}

	function handle_keydown(e: KeyboardEvent) {
		if (e.key === 'Enter') handle_save();
	}
</script>

<div class="custom-palette">
	<div class="cp-row">
		<span class="cp-label">Accent</span>
		<div class="cp-input-group">
			<input type="color" class="cp-color-input" bind:value={accent_hex} />
			<input type="text" class="cp-hex-input" bind:value={accent_hex}
				placeholder="#3b82f6" maxlength="7" />
		</div>
	</div>

	<div class="cp-row">
		<span class="cp-label">Gray</span>
		<div class="cp-input-group">
			<input type="color" class="cp-color-input" bind:value={gray_hex} />
			<input type="text" class="cp-hex-input" bind:value={gray_hex}
				placeholder="#8b8d98" maxlength="7" />
		</div>
	</div>

	<div class="cp-row">
		<span class="cp-label">Background</span>
		<div class="cp-input-group">
			<input type="color" class="cp-color-input" bind:value={background_hex} />
			<input type="text" class="cp-hex-input" bind:value={background_hex}
				placeholder="#ffffff" maxlength="7" />
		</div>
	</div>

	<!-- Accent scale preview -->
	<div class="cp-scale-section">
		<span class="cp-scale-title">Accent Scale</span>
		<div class="cp-scale-strip">
			{#each accent_steps as hex, i}
				<div class="cp-scale-cell" style="background:{hex};" title="Step {i+1}: {hex}">
					<span class="cp-step-num">{i + 1}</span>
				</div>
			{/each}
		</div>
		<div class="cp-scale-labels">
			{#each step_labels as lbl}
				<span class="cp-usage-label">{lbl}</span>
			{/each}
		</div>
	</div>

	<!-- Gray scale preview -->
	<div class="cp-scale-section">
		<span class="cp-scale-title">Gray Scale</span>
		<div class="cp-scale-strip">
			{#each gray_steps as hex, i}
				<div class="cp-scale-cell" style="background:{hex};" title="Step {i+1}: {hex}">
					<span class="cp-step-num">{i + 1}</span>
				</div>
			{/each}
		</div>
		<div class="cp-scale-labels">
			{#each step_labels as lbl}
				<span class="cp-usage-label">{lbl}</span>
			{/each}
		</div>
	</div>

	<!-- Save -->
	<div class="cp-save-row">
		<input type="text" class="cp-name-input" bind:value={palette_name}
			placeholder="palette-name" maxlength="24" onkeydown={handle_keydown} />
		<button class="cp-save-btn" onclick={handle_save}
			disabled={generating || !palette_name.trim()}>Save</button>
	</div>
	{#if error_msg}
		<div class="cp-error">{error_msg}</div>
	{/if}

	<!-- Saved palettes list -->
	{#if saved_names.length > 0}
		<div class="cp-saved">
			<span class="cp-label">Saved</span>
			<div class="cp-saved-list">
				{#each saved_names as name}
					<span class="cp-saved-chip">
						{name}
						<button class="cp-chip-x" onclick={() => onremove(name)}
							title="Remove {name}">&times;</button>
					</span>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.custom-palette { display:flex; flex-direction:column; gap:10px; }

	.cp-row { display:flex; align-items:center; gap:8px; }
	.cp-label { font-size:11px; color:#999; text-transform:uppercase; letter-spacing:.5px; width:80px; flex-shrink:0; }
	.cp-input-group { display:flex; align-items:center; gap:6px; flex:1; }

	.cp-color-input {
		width:28px; height:28px; padding:0; border:1px solid #2a2a2a;
		border-radius:6px; background:none; cursor:pointer; flex-shrink:0;
	}
	.cp-color-input::-webkit-color-swatch-wrapper { padding:2px; }
	.cp-color-input::-webkit-color-swatch { border-radius:4px; border:none; }

	.cp-hex-input {
		flex:1; background:#141414; border:1px solid #2a2a2a; border-radius:6px;
		color:#ddd; font-size:11px; padding:6px 8px; font-family:'SF Mono','Fira Code',monospace;
		outline:none; box-sizing:border-box; min-width:0;
	}
	.cp-hex-input:focus { border-color:#3b82f6; }

	.cp-scale-section { display:flex; flex-direction:column; gap:3px; }
	.cp-scale-title { font-size:11px; color:#999; text-transform:uppercase; letter-spacing:.5px; margin-top:6px; }

	.cp-scale-strip {
		display:flex; gap:1px; height:44px; border-radius:6px; overflow:hidden;
	}
	.cp-scale-cell {
		flex:1; display:flex; align-items:center; justify-content:center;
		position:relative; cursor:default;
	}
	.cp-step-num {
		font-size:10px; font-weight:600; color:#0009; mix-blend-mode:multiply;
	}

	.cp-scale-labels { display:flex; gap:1px; margin-top:1px; }
	.cp-usage-label { flex:1; text-align:center; font-size:9px; color:#999; text-transform:uppercase; letter-spacing:.3px; }

	.cp-save-row { display:flex; gap:6px; margin-top:4px; }
	.cp-name-input {
		flex:1; background:#141414; border:1px solid #2a2a2a; border-radius:6px;
		color:#ddd; font-size:11px; padding:6px 8px; font-family:inherit; outline:none;
		box-sizing:border-box; min-width:0;
	}
	.cp-name-input:focus { border-color:#3b82f6; }

	.cp-save-btn {
		padding:6px 14px; border-radius:6px; background:#3b82f6; border:none;
		color:#fff; font-size:11px; font-weight:500; cursor:pointer; font-family:inherit;
		white-space:nowrap; flex-shrink:0;
	}
	.cp-save-btn:hover { background:#2563eb; }
	.cp-save-btn:disabled { opacity:.4; cursor:default; }

	.cp-error { font-size:10px; color:#ef4444; margin-top:-4px; }

	.cp-saved { display:flex; flex-direction:column; gap:6px; margin-top:4px; }
	.cp-saved-list { display:flex; flex-wrap:wrap; gap:4px; }
	.cp-saved-chip {
		display:inline-flex; align-items:center; gap:4px; padding:3px 6px 3px 8px;
		border-radius:100px; background:#1a1a1a; border:1px solid #2a2a2a;
		color:#ccc; font-size:10px;
	}
	.cp-chip-x {
		display:inline-flex; align-items:center; justify-content:center;
		width:14px; height:14px; border-radius:50%; background:none;
		border:none; color:#888; font-size:12px; cursor:pointer; padding:0;
		line-height:1;
	}
	.cp-chip-x:hover { color:#ef4444; background:#2a1a1a; }
</style>
