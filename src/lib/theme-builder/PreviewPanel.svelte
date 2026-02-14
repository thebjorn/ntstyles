<script lang="ts">
	import type { ThemeConfig } from './types';
	import { generate_style_string } from './css-generator';
	import { font_families, get_color_steps } from './theme-data';

	let { theme, mode = 'light' }: { theme: ThemeConfig; mode?: 'light' | 'dark' } = $props();

	const preview_style = $derived(generate_style_string(theme));

	/** In dark mode, swap background to neutral-12 and text to neutral-1 */
	const dark_overrides = $derived(mode === 'dark'
		? `--background-color: var(--${theme.colors.neutral_color}-12); --text-color: var(--${theme.colors.neutral_color}-2); --text-color-shy: var(--${theme.colors.neutral_color}-8); --heading-color: var(--${theme.colors.neutral_color}-1); --neutral-bg-subtle: var(--${theme.colors.neutral_color}-11); --neutral-bg: var(--${theme.colors.neutral_color}-10); --neutral-line: var(--${theme.colors.neutral_color}-9);`
		: '');

	const heading_sizes = $derived({
		h1: theme.fonts.headings.base_size * Math.pow(theme.fonts.headings.scale, 5),
		h2: theme.fonts.headings.base_size * Math.pow(theme.fonts.headings.scale, 4),
		h3: theme.fonts.headings.base_size * Math.pow(theme.fonts.headings.scale, 3),
		h4: theme.fonts.headings.base_size * Math.pow(theme.fonts.headings.scale, 2),
		h5: theme.fonts.headings.base_size * Math.pow(theme.fonts.headings.scale, 1),
		h6: theme.fonts.headings.base_size,
	});

	const text_font = $derived(font_families[theme.fonts.text.name] ?? theme.fonts.text.name);
	const heading_font = $derived(font_families[theme.fonts.headings.name] ?? theme.fonts.headings.name);

	const table_rows = [
		{ name: 'Alex Morgan', status: 'Active', sentiment: 'success', role: 'Admin' },
		{ name: 'Sam Rivera', status: 'Pending', sentiment: 'warning', role: 'Editor' },
		{ name: 'Jordan Lee', status: 'Inactive', sentiment: 'danger', role: 'Viewer' },
		{ name: 'Casey Wu', status: 'Active', sentiment: 'success', role: 'Editor' },
	];
</script>

<!-- The preview container has all theme CSS variables applied as inline styles -->
<div class="preview" style="{preview_style} {dark_overrides} font-family:{text_font}; font-size:{theme.fonts.text.base_size}px; font-weight:{theme.fonts.text.weight}; line-height:{theme.fonts.text.line_height}; background-color: var(--background-color); color: var(--text-color);">
	<div class="preview-inner">
		<div class="preview-header">
			<span class="badge">Live Preview</span>
			<h1 class="preview-title" style="font-family:{heading_font}; font-size:{heading_sizes.h2.toFixed(0)}px; font-weight:{theme.fonts.headings.weight}; color:var(--heading-color);">
				Theme Preview
			</h1>
			<p class="preview-desc">See your ntstyles design system tokens in action</p>
		</div>

		<hr class="rule" />

		<!-- Typography Specimen -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Typography Specimen</h2>
			<div class="specimen-box">
			{#each (['h1','h2','h3','h4','h5','h6'] as const) as tag}
				{@const size = heading_sizes[tag]}
				<div style="font-family:{heading_font}; font-size:{size.toFixed(1)}px; font-weight:{theme.fonts.headings.weight}; color:var(--heading-color); line-height:1.2;">
					{tag.toUpperCase()} &middot; {size.toFixed(0)}px
				</div>
			{/each}
				<div style="color:var(--text-color);">
					Body text ({theme.fonts.text.base_size}px) &mdash; The quick brown fox jumps over the lazy dog.
					This is how paragraph text appears with your chosen font family and base size.
				</div>
				<div style="font-size:{(theme.fonts.text.base_size * 0.875).toFixed(0)}px; color:var(--text-color-shy);">
					Muted text &mdash; Used for captions, labels, and secondary content.
				</div>
			</div>
		</section>

		<!-- Color Palettes -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Color Palettes</h2>
			<div class="palettes">
				{#each [
					['Primary', theme.colors.primary_color],
					['Secondary', theme.colors.secondary_color],
					['Tertiary', theme.colors.tertiary_color],
					['Neutral', theme.colors.neutral_color],
					['Theme', theme.colors.theme_color],
				] as [label, color_name]}
					<div>
						<div class="palette-label">{label} ({color_name})</div>
						<div class="palette-bar">
							{#each get_color_steps(color_name) as hex, i}
								<div class="palette-cell" style="background:{hex};" title="{color_name}-{i+1}: {hex}"></div>
							{/each}
						</div>
						<div class="palette-numbers">
							{#each Array(12) as _, i}
								<span>{i+1}</span>
							{/each}
						</div>
					</div>
				{/each}
			</div>

			<!-- Semantic colors -->
			<div class="semantic-row">
				{#each Object.entries(theme.colors.semantic_colors).slice(0, 6) as [name, color]}
					<div class="semantic-card" style="background:var(--{name}); color:var(--on-{name});">
						<span class="semantic-label">{name}</span>
						<span class="semantic-sub">{color}-9</span>
					</div>
				{/each}
			</div>
		</section>

		<!-- Buttons -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Buttons</h2>
			<div class="buttons-row">
				<button class="btn btn-primary" style="background:var(--primary-solid); color:var(--on-primary-solid); border-radius:{theme.border.radius}px;">
					Primary
				</button>
				<button class="btn btn-secondary" style="background:var(--secondary-bg); color:var(--secondary-text); border-radius:{theme.border.radius}px;">
					Secondary
				</button>
				<button class="btn btn-outline" style="border:var(--border); color:var(--primary-text); border-radius:{theme.border.radius}px;">
					Outline
				</button>
				<button class="btn btn-danger" style="background:var(--danger); color:var(--on-danger); border-radius:{theme.border.radius}px;">
					Danger
				</button>
				<button class="btn btn-success" style="background:var(--success); color:var(--on-success); border-radius:{theme.border.radius}px;">
					Success
				</button>
				<button class="btn btn-ghost" style="color:var(--primary-text); border-radius:{theme.border.radius}px;">
					Ghost
				</button>
			</div>
		</section>

		<!-- Form Elements -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Form Elements</h2>
			<div class="form-card" style="border:var(--border); border-radius:{theme.border.radius}px;">
				<div class="form-card-header">
					<div class="form-card-title" style="font-family:{heading_font}; font-weight:{theme.fonts.headings.weight};">Contact Form</div>
					<div class="form-card-desc">Fill out the fields below to get in touch</div>
				</div>
				<div class="form-fields">
					<div class="field">
						<span class="form-label">Full Name</span>
						<input class="form-input" placeholder="Enter your name" style="border:var(--border); border-radius:{theme.border.radius}px;" />
					</div>
					<div class="field">
						<span class="form-label">Email Address</span>
						<input type="email" class="form-input" placeholder="you@example.com" style="border:var(--border); border-radius:{theme.border.radius}px;" />
					</div>
					<div class="field">
						<span class="form-label">Message</span>
						<textarea class="form-textarea" placeholder="Your message..." rows="3" style="border:var(--border); border-radius:{theme.border.radius}px;"></textarea>
					</div>
				</div>
				<div class="form-card-footer">
					<button class="btn btn-primary" style="background:var(--primary-solid); color:var(--on-primary-solid); border-radius:{theme.border.radius}px;">Send Message</button>
				</div>
			</div>
		</section>

		<!-- Cards -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Cards</h2>
			<div class="cards-grid">
				{#each ['Analytics Dashboard', 'User Management', 'System Settings'] as title, i}
					<div class="card" style="border:var(--border); border-radius:{theme.border.radius}px;">
						<div class="card-header">
							<div class="card-dot" style="background:var(--{['primary','secondary','tertiary'][i]}-solid);"></div>
							<div class="card-title" style="font-family:{heading_font}; font-weight:{theme.fonts.headings.weight};">{title}</div>
						</div>
						<div class="card-body">
							Manage and configure your {title.toLowerCase()} with theme-aware components.
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- Data Table -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Data Table</h2>
			<div class="table-wrap" style="border:var(--border); border-radius:{theme.border.radius}px;">
				<table class="data-table">
					<thead>
						<tr><th>Name</th><th>Status</th><th>Role</th></tr>
					</thead>
					<tbody>
						{#each table_rows as row}
							<tr>
								<td class="cell-name">{row.name}</td>
								<td>
									<span class="status-badge" style="background:var(--{row.sentiment}); color:var(--on-{row.sentiment});">{row.status}</span>
								</td>
								<td class="cell-role">{row.role}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<!-- Spacing Scale -->
		<section>
			<h2 class="section-title" style="font-family:{heading_font}; color:var(--heading-color);">Spacing Scale</h2>
			<div class="specimen-box">
				{#each [['xs', theme.spacing.xs], ['sm', theme.spacing.sm], ['md', theme.spacing.md], ['lg', theme.spacing.lg]] as [key, val]}
					<div class="spacing-row">
						<span class="spacing-label">{key} ({val}px)</span>
						<div class="spacing-bar-track">
							<div class="spacing-bar" style="width:{val}px; background:var(--primary-solid);"></div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>
</div>

<style>
	.preview { overflow-y:auto; flex:1; height:0; }
	.preview-inner { max-width:860px; margin:0 auto; padding:40px 48px 80px; }
	.preview-header { margin-bottom:4px; }
	.badge { display:inline-block; font-size:11px; font-weight:500; color:var(--text-color-shy); background:var(--neutral-bg-subtle); border:1px solid var(--neutral-line); padding:2px 10px; border-radius:100px; margin-bottom:12px; }
	.preview-title { margin:0 0 6px; line-height:1.2; }
	.preview-desc { font-size:14px; color:var(--text-color-shy); margin:0; }
	.rule { border:none; border-top:1px solid var(--neutral-line); margin:24px 0; }
	section { margin-bottom:36px; }
	.section-title { font-size:16px; margin:0 0 16px; }

	.specimen-box { background:var(--neutral-bg-subtle); border:1px solid var(--neutral-line); border-radius:10px; padding:24px; display:flex; flex-direction:column; gap:12px; }

	.palettes { display:flex; flex-direction:column; gap:16px; }
	.palette-label { font-size:12px; font-weight:500; color:var(--text-color-shy); margin-bottom:6px; }
	.palette-bar { display:flex; height:40px; border-radius:8px; overflow:hidden; gap:2px; }
	.palette-cell { flex:1; transition:transform .15s; cursor:pointer; }
	.palette-cell:hover { transform:scaleY(1.15); }
	.palette-numbers { display:flex; margin-top:2px; }
	.palette-numbers span { flex:1; text-align:center; font-size:9px; color:var(--text-color-shy); font-family:'SF Mono','Fira Code',monospace; }

	.semantic-row { display:grid; grid-template-columns:repeat(auto-fill, minmax(120px, 1fr)); gap:10px; margin-top:20px; }
	.semantic-card { padding:14px 12px; border-radius:10px; display:flex; flex-direction:column; gap:2px; }
	.semantic-label { font-size:12px; font-weight:600; text-transform:capitalize; }
	.semantic-sub { font-size:9px; opacity:.7; font-family:'SF Mono','Fira Code',monospace; }

	.buttons-row { display:flex; flex-wrap:wrap; gap:10px; background:var(--neutral-bg-subtle); padding:24px; border-radius:10px; border:1px solid var(--neutral-line); }
	.btn { padding:9px 18px; font-size:13px; font-weight:500; border:none; cursor:pointer; font-family:inherit; transition:opacity .15s; }
	.btn:hover { opacity:.85; }
	.btn-ghost { background:transparent; }
	.btn-ghost:hover { background:var(--neutral-bg); }
	.btn-outline { background:transparent; }

	.form-card { background:var(--background-color); overflow:hidden; }
	.form-card-header { padding:20px 24px 0; }
	.form-card-title { font-size:18px; color:var(--heading-color); margin-bottom:4px; }
	.form-card-desc { font-size:13px; color:var(--text-color-shy); }
	.form-fields { padding:20px 24px; display:flex; flex-direction:column; gap:14px; }
	.field { display:flex; flex-direction:column; gap:5px; }
	.form-label { font-size:13px; font-weight:500; }
	.form-input, .form-textarea { padding:9px 12px; font-size:14px; font-family:inherit; background:var(--background-color); color:var(--text-color); outline:none; }
	.form-input:focus, .form-textarea:focus { border-color:var(--primary-solid) !important; box-shadow:0 0 0 2px var(--primary-bg); }
	.form-textarea { resize:vertical; }
	.form-card-footer { padding:0 24px 20px; }

	.cards-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:14px; }
	.card { background:var(--background-color); overflow:hidden; }
	.card-header { padding:20px 20px 0; display:flex; align-items:center; gap:10px; }
	.card-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
	.card-title { font-size:15px; }
	.card-body { padding:10px 20px 20px; font-size:13px; color:var(--text-color-shy); line-height:1.5; }

	.table-wrap { overflow:hidden; }
	.data-table { width:100%; border-collapse:collapse; font-size:13px; }
	.data-table thead { background:var(--neutral-bg-subtle); }
	.data-table th { text-align:left; padding:10px 16px; font-weight:500; color:var(--text-color-shy); font-size:12px; border-bottom:1px solid var(--neutral-line); }
	.data-table td { padding:12px 16px; border-bottom:1px solid var(--neutral-bg); }
	.data-table tbody tr:last-child td { border-bottom:none; }
	.cell-name { font-weight:500; }
	.cell-role { color:var(--text-color-shy); }
	.status-badge { display:inline-block; padding:2px 10px; border-radius:100px; font-size:11px; font-weight:500; }

	.spacing-row { display:flex; align-items:center; gap:14px; }
	.spacing-label { font-size:12px; color:var(--text-color-shy); width:80px; flex-shrink:0; font-family:'SF Mono','Fira Code',monospace; }
	.spacing-bar-track { flex:1; height:24px; background:var(--neutral-bg); border-radius:4px; overflow:hidden; }
	.spacing-bar { height:100%; border-radius:4px; transition:width .3s; }
</style>
