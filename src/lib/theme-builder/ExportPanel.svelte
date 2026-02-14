<script lang="ts">
	import type { ThemeConfig } from './types';
	import { generate_css_file, generate_scss_map_json } from './css-generator';
	import { get_color_steps } from './theme-data';

	let { theme, onimport }: { theme: ThemeConfig; onimport: (json: string) => void } = $props();

	let active_tab = $state<'export' | 'import' | 'contrast'>('export');
	let import_text = $state('');
	let copy_msg = $state('');

	const css_export = $derived(generate_css_file(theme));
	const json_export = $derived(JSON.stringify(generate_scss_map_json(theme), null, 2));

	function copy(text: string, label: string) {
		navigator.clipboard.writeText(text);
		copy_msg = label;
		setTimeout(() => copy_msg = '', 2000);
	}

	function download(content: string, filename: string) {
		const blob = new Blob([content], { type: 'text/plain' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = filename; a.click();
		URL.revokeObjectURL(url);
	}

	function handle_import() {
		if (import_text.trim()) {
			onimport(import_text);
			import_text = '';
		}
	}

	// ── Contrast checker ──
	function get_luminance(hex: string): number {
		const h = hex.replace('#', '');
		if (h.length !== 6) return 0;
		const r = parseInt(h.substring(0, 2), 16) / 255;
		const g = parseInt(h.substring(2, 4), 16) / 255;
		const b = parseInt(h.substring(4, 6), 16) / 255;
		const [rs, gs, bs] = [r, g, b].map(c =>
			c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
		);
		return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
	}

	function contrast_ratio(c1: string, c2: string): number {
		const l1 = get_luminance(c1);
		const l2 = get_luminance(c2);
		return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
	}

	function wcag_level(ratio: number): { label: string; cls: string } {
		if (ratio >= 7) return { label: 'AAA', cls: 'pass-aaa' };
		if (ratio >= 4.5) return { label: 'AA', cls: 'pass-aa' };
		if (ratio >= 3) return { label: 'AA Large', cls: 'pass-large' };
		return { label: 'Fail', cls: 'fail' };
	}

	const checks = $derived(() => {
		const primary_steps = get_color_steps(theme.colors.primary_color);
		const neutral_steps = get_color_steps(theme.colors.neutral_color);
		const bg = primary_steps[0] ?? '#ffffff';  // step 1 (lightest)
		const pairs = [
			{ label: `${theme.colors.primary_color}-9 on background`, fg: primary_steps[8], bg },
			{ label: `${theme.colors.primary_color}-11 on background`, fg: primary_steps[10], bg },
			{ label: `${theme.colors.neutral_color}-12 on background`, fg: neutral_steps[11], bg },
			{ label: `${theme.colors.primary_color}-9 on white`, fg: primary_steps[8], bg: '#ffffff' },
			{ label: `${theme.colors.primary_color}-9 on black`, fg: primary_steps[8], bg: '#000000' },
		];

		// Add semantic color checks
		for (const [name, color] of Object.entries(theme.colors.semantic_colors).slice(0, 4)) {
			const steps = get_color_steps(color);
			pairs.push({ label: `${name} (${color}-9) on white`, fg: steps[8], bg: '#ffffff' });
		}

		return pairs.map(p => ({ ...p, ratio: contrast_ratio(p.fg, p.bg) }));
	});
</script>

<div class="export-panel">
	<div class="panel-header">
		<h2 class="panel-title">Export & Tools</h2>
		<p class="panel-desc">Export your theme or check accessibility</p>
	</div>

	<div class="tabs">
		{#each [['export', 'Export'], ['import', 'Import'], ['contrast', 'Contrast']] as [key, label]}
			<button class="tab" class:active={active_tab === key} onclick={() => active_tab = key as any}>{label}</button>
		{/each}
	</div>

	{#if active_tab === 'export'}
		<div class="tab-content">
			<div class="export-section">
				<div class="export-label-row">
					<span class="export-label">CSS — @layer ntstyles-theme</span>
					{#if copy_msg === 'css'}<span class="copy-badge">Copied</span>{/if}
				</div>
				<pre class="code-block">{css_export}</pre>
				<div class="btn-row">
					<button class="panel-btn primary" onclick={() => copy(css_export, 'css')}>Copy CSS</button>
					<button class="panel-btn" onclick={() => download(css_export, 'ntstyles-theme.css')}>Download .css</button>
				</div>
			</div>

			<div class="sep"></div>

			<div class="export-section">
				<div class="export-label-row">
					<span class="export-label">JSON (SCSS Map Format)</span>
					{#if copy_msg === 'json'}<span class="copy-badge">Copied</span>{/if}
				</div>
				<pre class="code-block short">{json_export}</pre>
				<div class="btn-row">
					<button class="panel-btn" onclick={() => copy(json_export, 'json')}>Copy JSON</button>
					<button class="panel-btn" onclick={() => download(json_export, 'ntstyles-theme.json')}>Download .json</button>
				</div>
			</div>
		</div>
	{:else if active_tab === 'import'}
		<div class="tab-content">
			<span class="export-label">Import Theme JSON</span>
			<textarea class="import-area" bind:value={import_text} placeholder="Paste your theme JSON here..."></textarea>
			<button class="panel-btn primary full" onclick={handle_import} disabled={!import_text.trim()}>Import Theme</button>
			<p class="import-hint">Paste a previously exported JSON config to restore your theme.</p>
		</div>
	{:else}
		<div class="tab-content">
			<span class="export-label">WCAG Contrast Ratios</span>
			<div class="contrast-list">
				{#each checks() as check}
					{@const level = wcag_level(check.ratio)}
					<div class="contrast-item">
						<div class="contrast-top">
							<div class="contrast-swatches">
								<div class="cswatch" style="background:{check.fg}; z-index:2;"></div>
								<div class="cswatch" style="background:{check.bg}; margin-left:-6px; border:1px solid #333;"></div>
							</div>
							<span class="contrast-label">{check.label}</span>
							<span class="ratio-badge {level.cls}">{check.ratio.toFixed(2)}:1</span>
						</div>
						<span class="level-tag {level.cls}">{level.label}</span>
					</div>
				{/each}
			</div>

			<div class="wcag-legend">
				<div class="legend-title">WCAG Guidelines</div>
				<div class="legend-item"><span class="ld pass-aaa">AAA</span> 7:1 ratio (enhanced)</div>
				<div class="legend-item"><span class="ld pass-aa">AA</span> 4.5:1 ratio (normal text)</div>
				<div class="legend-item"><span class="ld pass-large">AA Lg</span> 3:1 ratio (18pt+)</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.export-panel { display:flex; flex-direction:column; height:100%; overflow-y:auto; }
	.panel-header { padding:16px; border-bottom:1px solid #1e1e1e; }
	.panel-title { font-size:14px; font-weight:600; color:#f0f0f0; margin:0; }
	.panel-desc { font-size:11px; color:#999; margin:4px 0 0; }

	.tabs { display:flex; padding:0 12px; gap:2px; border-bottom:1px solid #1e1e1e; }
	.tab { flex:1; padding:10px; background:none; border:none; color:#999; font-size:12px; font-weight:500; cursor:pointer; border-bottom:2px solid transparent; font-family:inherit; transition:all .15s; }
	.tab:hover { color:#aaa; }
	.tab.active { color:#fff; border-bottom-color:#3b82f6; }

	.tab-content { padding:16px; display:flex; flex-direction:column; gap:12px; }

	.export-section { display:flex; flex-direction:column; gap:8px; }
	.export-label-row { display:flex; align-items:center; justify-content:space-between; }
	.export-label { font-size:11px; color:#999; text-transform:uppercase; letter-spacing:.5px; }
	.copy-badge { font-size:10px; color:#22c55e; background:#0a2a15; border:1px solid #166534; padding:1px 8px; border-radius:100px; }

	.code-block { background:#0a0a0a; color:#aaa; padding:12px; border-radius:8px; font-size:11px; line-height:1.5; font-family:'SF Mono','Fira Code',monospace; overflow:auto; max-height:240px; border:1px solid #1e1e1e; margin:0; white-space:pre; }
	.code-block.short { max-height:160px; }

	.btn-row { display:flex; gap:8px; }
	.panel-btn { flex:1; padding:8px; border-radius:6px; font-size:12px; font-weight:500; cursor:pointer; border:1px solid #2a2a2a; background:#141414; color:#ccc; font-family:inherit; transition:all .15s; }
	.panel-btn:hover { background:#1e1e1e; border-color:#444; color:#fff; }
	.panel-btn.primary { background:#2563eb; border-color:#2563eb; color:#fff; }
	.panel-btn.primary:hover { background:#1d4ed8; }
	.panel-btn.full { width:100%; }
	.panel-btn:disabled { opacity:.4; cursor:not-allowed; }

	.sep { height:1px; background:#1e1e1e; }

	.import-area { width:100%; height:200px; background:#0a0a0a; border:1px solid #2a2a2a; border-radius:8px; color:#ccc; font-size:11px; font-family:'SF Mono','Fira Code',monospace; padding:12px; resize:none; outline:none; box-sizing:border-box; }
	.import-area:focus { border-color:#3b82f6; }
	.import-hint { font-size:10px; color:#888; margin:0; }

	.contrast-list { display:flex; flex-direction:column; gap:8px; }
	.contrast-item { background:#141414; border:1px solid #1e1e1e; border-radius:8px; padding:10px 12px; }
	.contrast-top { display:flex; align-items:center; gap:8px; margin-bottom:6px; }
	.contrast-swatches { display:flex; align-items:center; }
	.cswatch { width:22px; height:22px; border-radius:50%; position:relative; }
	.contrast-label { font-size:11px; color:#aaa; flex:1; }
	.ratio-badge { font-size:10px; font-weight:600; padding:2px 8px; border-radius:100px; }
	.ratio-badge.pass-aaa, .ratio-badge.pass-aa { background:#052e16; color:#22c55e; }
	.ratio-badge.pass-large { background:#2a1a00; color:#f59e0b; }
	.ratio-badge.fail { background:#2a0a0a; color:#ef4444; }

	.level-tag { font-size:10px; font-weight:500; padding:1px 8px; border-radius:4px; border:1px solid; }
	.level-tag.pass-aaa { border-color:#166534; color:#22c55e; }
	.level-tag.pass-aa { border-color:#166534; color:#22c55e; }
	.level-tag.pass-large { border-color:#a16207; color:#f59e0b; }
	.level-tag.fail { border-color:#991b1b; color:#ef4444; }

	.wcag-legend { background:#141414; border:1px solid #1e1e1e; border-radius:8px; padding:12px; margin-top:4px; }
	.legend-title { font-size:11px; font-weight:500; color:#aaa; margin-bottom:8px; }
	.legend-item { font-size:10px; color:#999; display:flex; align-items:center; gap:6px; margin-bottom:4px; }
	.ld { font-size:9px; font-weight:600; padding:1px 6px; border-radius:3px; }
	.ld.pass-aaa { color:#22c55e; }
	.ld.pass-aa { color:#22c55e; }
	.ld.pass-large { color:#f59e0b; }
</style>
