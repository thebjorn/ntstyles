<script lang="ts">
	import type { ThemeConfig } from './types';
	import {
		all_color_names, neutral_color_names, chromatic_color_names,
		get_swatch_color, get_color_steps,
		font_families, typographic_scales, theme_presets,
		register_custom_palette, remove_custom_palette, get_custom_palette_names,
	} from './theme-data';
	import CustomPalettePanel from './CustomPalettePanel.svelte';

	let { theme = $bindable(), onchange }: { theme: ThemeConfig; onchange: () => void } = $props();

	let sections = $state<Record<string, boolean>>({
		preset: true, custom_palette: false, colors: true, semantic: false, typography: false, borders: false, spacing: false,
	});

	/** Reactive list of custom palette names */
	let custom_names = $state<string[]>([]);

	/** Color lists that include custom palettes */
	let all_with_custom = $derived([...all_color_names, ...custom_names]);
	let neutral_with_custom = $derived([...neutral_color_names, ...custom_names]);

	function handle_register_palette(name: string, accent_steps: string[], gray_steps: string[]) {
		register_custom_palette(name, accent_steps);
		register_custom_palette(`${name}-gray`, gray_steps);
		custom_names = get_custom_palette_names();
	}

	function handle_remove_palette(name: string) {
		remove_custom_palette(name);
		remove_custom_palette(`${name}-gray`);
		custom_names = get_custom_palette_names();
	}

	/** Saved palette display names (accent only, not the -gray variants) */
	let saved_display_names = $derived(custom_names.filter((n) => !n.endsWith('-gray')));

	/** Color role definitions for the Colors section */
	type ColorRole = { field: string; label: string; options: string[] };
	let color_roles = $derived<ColorRole[]>([
		{ field: 'theme_color', label: 'Theme / Accent', options: all_with_custom },
		{ field: 'neutral_color', label: 'Neutral', options: neutral_with_custom },
		{ field: 'primary_color', label: 'Primary', options: all_with_custom },
		{ field: 'secondary_color', label: 'Secondary', options: all_with_custom },
		{ field: 'tertiary_color', label: 'Tertiary', options: all_with_custom },
	]);

	function toggle_section(key: string) {
		sections[key] = !sections[key];
	}

	function load_preset(name: string) {
		const preset = theme_presets[name];
		if (preset) {
			Object.assign(theme, structuredClone(preset));
			onchange();
		}
	}

	/** Update a nested color field and auto-derive dependent tokens */
	function set_color_role(field: string, value: string) {
		(theme.colors as any)[field] = value;

		// Auto-derive dependent tokens when main colors change
		if (field === 'theme_color') {
			theme.colors.accent = value;
			theme.colors.background = `${value}-1`;
			theme.colors.heading = `${value}-11`;
			theme.border.color = `${value}-7`;
		}
		if (field === 'neutral_color') {
			theme.colors.text = `${value}-12`;
		}
		if (field === 'primary_color') {
			theme.colors.background = `${value}-1`;
			theme.colors.context_colors.active = value;
			theme.colors.context_colors.selected = value;
		}
		onchange();
	}

	function set_semantic(name: string, value: string) {
		theme.colors.semantic_colors[name] = value;
		onchange();
	}
</script>

<div class="sidebar">
	<div class="sidebar-header">
		<div class="logo">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a4 4 0 0 1-4 4zm0 0h12a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 0 1 2.828 0l2.829 2.829a2 2 0 0 1 0 2.828l-8.486 8.485M7 17h.01"/></svg>
		</div>
		<div>
			<div class="brand">ntstyles</div>
			<div class="brand-sub">Theme Builder</div>
		</div>
	</div>

	<div class="tb-sections">
		<!-- PRESET -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('preset')}>
				<span>Start From</span>
				<svg class="chevron" class:open={sections.preset} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.preset}
				<div class="section-content">
					<div class="preset-grid">
						{#each Object.entries(theme_presets) as [key, preset]}
							<button class="preset-btn" onclick={() => load_preset(key)}
								title={preset.name}>
								<span class="preset-dot" style="background:{get_swatch_color(preset.colors.theme_color)};"></span>
								<span>{preset.name}</span>
							</button>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		<!-- CUSTOM PALETTE -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('custom_palette')}>
				<span>Custom Palette</span>
				<svg class="chevron" class:open={sections.custom_palette} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.custom_palette}
				<div class="section-content">
					<CustomPalettePanel
						onregister={handle_register_palette}
						onremove={handle_remove_palette}
						saved_names={saved_display_names}
					/>
				</div>
			{/if}
		</div>

		<!-- COLORS -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('colors')}>
				<span>Colors</span>
				<svg class="chevron" class:open={sections.colors} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.colors}
				<div class="section-content">
					{#each color_roles as { field, label, options }}
						<span class="field-label">{label}</span>
						<div class="palette-select">
							{#each options as name}
								<button
									class="palette-chip"
									class:active={(theme.colors as any)[field] === name}
									onclick={() => set_color_role(field, name)}
									title={name}
								>
									<span class="chip-dot" style="background:{get_swatch_color(name)};"></span>
									<span class="chip-label">{name}</span>
								</button>
							{/each}
						</div>
						<div class="palette-strip">
							{#each get_color_steps((theme.colors as any)[field]) as hex, i}
								<div class="strip-cell" style="background:{hex};" title="Step {i+1}: {hex}"></div>
							{/each}
						</div>
					{/each}

					<div class="divider"></div>

					<!-- Individual token overrides -->
					<span class="field-label">Token Overrides</span>
					{#each [
						['background', 'Background'],
						['text', 'Text'],
						['heading', 'Heading'],
						['text_shy', 'Muted Text'],
						['text_inverse', 'Inverse Text'],
					] as [field, label]}
						<div class="token-row">
							<span class="token-label">{label}</span>
							<input type="text" class="text-input mono sm"
								value={(theme.colors as any)[field]}
								onchange={(e) => { (theme.colors as any)[field] = (e.currentTarget as HTMLInputElement).value; onchange(); }}
							/>
						</div>
					{/each}
				</div>
			{/if}
		</div>

		<!-- SEMANTIC COLORS -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('semantic')}>
				<span>Semantic Colors</span>
				<svg class="chevron" class:open={sections.semantic} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.semantic}
				<div class="section-content">
				{#each Object.entries(theme.colors.semantic_colors) as [name, color]}
					<span class="field-label" style="text-transform:capitalize;">{name}</span>
					<div class="palette-select compact">
						{#each all_with_custom as cn}
								<button
									class="palette-chip sm"
									class:active={color === cn}
									onclick={() => set_semantic(name, cn)}
									title={cn}
								>
									<span class="chip-dot sm" style="background:{get_swatch_color(cn)};"></span>
									<span class="chip-label">{cn}</span>
								</button>
							{/each}
						</div>
					{/each}
				</div>
			{/if}
		</div>

		<!-- TYPOGRAPHY -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('typography')}>
				<span>Typography</span>
				<svg class="chevron" class:open={sections.typography} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.typography}
				<div class="section-content">
					<span class="field-label">Text Font</span>
					<select class="select-input" bind:value={theme.fonts.text.name} onchange={onchange}>
						{#each Object.keys(font_families) as key}
							<option value={key}>{key}</option>
						{/each}
					</select>

					<span class="field-label">Text Base Size (px)</span>
					<input type="number" class="text-input" bind:value={theme.fonts.text.base_size} onchange={onchange} min="10" max="24" />

					<span class="field-label">Text Scale</span>
					<select class="select-input" bind:value={theme.fonts.text.scale} onchange={onchange}>
						{#each Object.entries(typographic_scales) as [label, value]}
							<option value={value}>{label}</option>
						{/each}
					</select>

					<span class="field-label">Text Weight</span>
					<input type="number" class="text-input" bind:value={theme.fonts.text.weight} onchange={onchange} min="100" max="900" step="100" />

					<span class="field-label">Text Line Height</span>
					<input type="number" class="text-input" bind:value={theme.fonts.text.line_height} onchange={onchange} min="1" max="2.5" step="0.05" />

					<div class="divider"></div>

					<span class="field-label">Heading Font</span>
					<select class="select-input" bind:value={theme.fonts.headings.name} onchange={onchange}>
						{#each Object.keys(font_families) as key}
							<option value={key}>{key}</option>
						{/each}
					</select>

					<span class="field-label">Heading Base Size (px)</span>
					<input type="number" class="text-input" bind:value={theme.fonts.headings.base_size} onchange={onchange} min="10" max="24" />

					<span class="field-label">Heading Scale</span>
					<select class="select-input" bind:value={theme.fonts.headings.scale} onchange={onchange}>
						{#each Object.entries(typographic_scales) as [label, value]}
							<option value={value}>{label}</option>
						{/each}
					</select>

					<span class="field-label">Heading Weight</span>
					<input type="number" class="text-input" bind:value={theme.fonts.headings.weight} onchange={onchange} min="100" max="900" step="100" />
				</div>
			{/if}
		</div>

		<!-- BORDERS -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('borders')}>
				<span>Borders</span>
				<svg class="chevron" class:open={sections.borders} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.borders}
				<div class="section-content">
					<span class="field-label">Border Color Token</span>
					<input type="text" class="text-input mono" bind:value={theme.border.color} onchange={onchange} placeholder="e.g. blue-7" />

					<span class="field-label">Width (px)</span>
					<input type="number" class="text-input" bind:value={theme.border.width} onchange={onchange} min="0" max="8" />

					<span class="field-label">Radius (px)</span>
					<input type="number" class="text-input" bind:value={theme.border.radius} onchange={onchange} min="0" max="32" />

					<div class="border-preview-box" style="border:{theme.border.width}px solid var(--{theme.border.color}); border-radius:{theme.border.radius}px;">
						Preview
					</div>
				</div>
			{/if}
		</div>

		<!-- SPACING -->
		<div class="tb-section">
			<button class="section-trigger" onclick={() => toggle_section('spacing')}>
				<span>Spacing</span>
				<svg class="chevron" class:open={sections.spacing} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
			</button>
			{#if sections.spacing}
				<div class="section-content">
					{#each [['xs','Extra Small'],['sm','Small'],['md','Medium'],['lg','Large']] as [key, label]}
						<span class="field-label">{label} (px)</span>
						<input type="number" class="text-input" bind:value={theme.spacing[key]} onchange={onchange} min="0" max="96" />
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.sidebar { display:flex; flex-direction:column; height:100%; }
	.sidebar-header { display:flex; align-items:center; gap:10px; padding:16px; border-bottom:1px solid #1e1e1e; }
	.logo { width:32px; height:32px; border-radius:8px; background:linear-gradient(135deg,#3b82f6,#8b5cf6); display:flex; align-items:center; justify-content:center; color:#fff; flex-shrink:0; }
	.logo svg { width:18px; height:18px; flex-shrink:0; }
	.brand { font-weight:600; font-size:14px; color:#f0f0f0; }
	.brand-sub { font-size:11px; color:#999; }
	.tb-sections { padding:8px 0; flex:1; overflow-y:auto; }
	.tb-section { border-bottom:1px solid #1a1a1a; }
	.section-trigger { display:flex; align-items:center; justify-content:space-between; width:100%; padding:12px 16px; background:none; border:none; color:#ccc; font-size:13px; font-weight:500; cursor:pointer; font-family:inherit; }
	.section-trigger:hover { color:#fff; background:#141414; }
	.chevron { width:14px; height:14px; transition:transform .2s; flex-shrink:0; }
	.chevron.open { transform:rotate(180deg); }
	.section-content { padding:4px 16px 16px; display:flex; flex-direction:column; gap:8px; }
	.field-label { font-size:11px; color:#999; text-transform:uppercase; letter-spacing:.5px; margin-top:4px; }
	.text-input { flex:1; background:#141414; border:1px solid #2a2a2a; border-radius:6px; color:#ddd; font-size:12px; padding:7px 10px; font-family:inherit; outline:none; width:100%; box-sizing:border-box; }
	.text-input:focus { border-color:#3b82f6; }
	.text-input.mono { font-family:'SF Mono','Fira Code',monospace; font-size:11px; }
	.text-input.sm { font-size:10px; padding:5px 8px; }
	.select-input { width:100%; background:#141414; border:1px solid #2a2a2a; border-radius:6px; color:#ddd; font-size:12px; padding:7px 10px; font-family:inherit; outline:none; cursor:pointer; }
	.select-input:focus { border-color:#3b82f6; }
	.palette-select { display:flex; flex-wrap:wrap; gap:4px; }
	.palette-select.compact { gap:3px; }
	.palette-chip { display:flex; align-items:center; gap:4px; padding:3px 8px 3px 4px; border-radius:100px; background:#1a1a1a; border:1px solid #2a2a2a; color:#aaa; font-size:10px; cursor:pointer; font-family:inherit; }
	.palette-chip:hover { border-color:#444; color:#ddd; }
	.palette-chip.active { border-color:#3b82f6; color:#fff; background:#1a2a3a; }
	.palette-chip.sm { padding:2px 6px 2px 3px; font-size:9px; }
	.chip-dot { width:12px; height:12px; border-radius:50%; flex-shrink:0; }
	.chip-dot.sm { width:10px; height:10px; }
	.chip-label { text-transform:capitalize; }
	.palette-strip { display:flex; gap:2px; height:24px; border-radius:4px; overflow:hidden; }
	.strip-cell { flex:1; }
	.divider { height:1px; background:#1e1e1e; margin:6px 0; }
	.token-row { display:flex; align-items:center; gap:8px; }
	.token-label { font-size:10px; color:#999; width:70px; flex-shrink:0; }
	.preset-grid { display:flex; flex-wrap:wrap; gap:6px; }
	.preset-btn { display:flex; align-items:center; gap:6px; padding:6px 12px 6px 8px; border-radius:8px; background:#1a1a1a; border:1px solid #2a2a2a; color:#ccc; font-size:11px; cursor:pointer; font-family:inherit; transition:all .15s; }
	.preset-btn:hover { border-color:#3b82f6; color:#fff; background:#1a2a3a; }
	.preset-dot { width:14px; height:14px; border-radius:50%; flex-shrink:0; }
	.border-preview-box { padding:16px; margin-top:8px; text-align:center; color:#999; font-size:12px; background:#0c0c0c; }
</style>
