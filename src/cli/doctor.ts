import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { DOCS_ASSETS } from './brand.js'
import {
	ASSETS,
	binCommands,
	DOCS_APP,
	inferSiteMeta,
	REPO_TOOLING_REF,
	resolveDocsSettings,
	SCAFFOLD_FILES,
	shippedFiles,
} from './docs-site.js'
import { exists, read } from './fs.js'

export interface Check {
	check: string
	status: 'ok' | 'warn' | 'fail'
	detail?: string
}

/** Report drift from what `init` scaffolds. Read-only. `brand/` itself is brand-kit's `doctor`'s job. */
export async function doctor(
	dir: string,
	pkg: Record<string, unknown> | null = null,
	flags: { url?: string; deploy?: string } = {}
): Promise<Check[]> {
	const out: Check[] = []
	const at = (rel: string) => path.join(dir, rel)

	// No docs site means init never ran here — skip rather than fail every check.
	if (!(await exists(at(DOCS_APP)))) {
		return [
			{
				check: DOCS_APP,
				status: 'warn',
				detail: 'not found — docs checks skipped; run `shared-docs init`',
			},
		]
	}

	for (const rel of SCAFFOLD_FILES) {
		out.push(
			(await exists(at(rel)))
				? { check: rel, status: 'ok' }
				: { check: rel, status: 'fail', detail: 'missing — run `shared-docs init`' }
		)
	}

	// The shipped theme files are meant to be identical everywhere; a hand edit is drift, not an error.
	for (const [asset, target] of shippedFiles({})) {
		if (!(await exists(at(target)))) continue
		const same =
			(await readFile(at(target), 'utf8')) === (await readFile(new URL(asset, ASSETS), 'utf8'))
		if (!same)
			out.push({
				check: `${target} matches shipped`,
				status: 'warn',
				detail:
					'differs from this version of shared-docs — `shared-docs init --update` replaces it',
			})
	}

	const contains = async (rel: string, needle: string | RegExp, check: string, detail: string) => {
		if (!(await exists(at(rel)))) return
		const text = await read(at(rel))
		const has = typeof needle === 'string' ? text.includes(needle) : needle.test(text)
		out.push(has ? { check, status: 'ok' } : { check, status: 'fail', detail })
	}
	const cfg = `${DOCS_APP}/docusaurus.config.ts`
	await contains(
		cfg,
		"'@rtorcato/shared-docs'",
		'config imports shared-docs',
		`${cfg} does not import @rtorcato/shared-docs`
	)
	await contains(
		cfg,
		'projectFamilyItems',
		'config renders the Projects dropdown/footer',
		`${cfg} never calls projectFamilyItems()`
	)
	// copyright() or footerCopyright() (the README's torcato.dev footer); either one is a real copyright line.
	await contains(
		cfg,
		/\b(?:footerC|c)opyright\(/,
		'config uses copyright() or footerCopyright()',
		`${cfg} hardcodes its copyright line`
	)
	// Warn, not fail: sites scaffolded before init wired it in are valid, just missing the torcato.dev links.
	if (await exists(at(cfg))) {
		const has = (await read(at(cfg))).includes("'@rtorcato/shared-docs/docusaurus'")
		out.push(
			has
				? { check: 'config adds the shared-docs docusaurus plugin', status: 'ok' }
				: {
						check: 'config adds the shared-docs docusaurus plugin',
						status: 'warn',
						detail: `${cfg} lacks '@rtorcato/shared-docs/docusaurus' in plugins (the torcato.dev breadcrumb) — see the README`,
					}
		)
	}
	await contains(
		`${DOCS_APP}/src/css/custom.css`,
		/@import\s+["']\.\/_jt-tokens\.css["'][\s\S]*@import\s+["']\.\/theme\.css["']/,
		'custom.css imports tokens then theme',
		'custom.css must @import _jt-tokens.css then theme.css'
	)
	await contains(
		`${DOCS_APP}/src/pages/index.tsx`,
		'Siblings',
		'landing page renders Siblings',
		'landing page does not render <Siblings>'
	)
	await contains(
		`${DOCS_APP}/package.json`,
		'"@rtorcato/shared-docs"',
		'docs app depends on shared-docs',
		'add @rtorcato/shared-docs to apps/docs dependencies'
	)

	// url/baseUrl and the workflow follow config.docs (or --url/--deploy, or the GitHub Pages default).
	const meta = inferSiteMeta(pkg, dir)
	const site = await resolveDocsSettings(dir, meta.owner, meta.repo, flags)
	if (await exists(at(cfg))) {
		const text = await read(at(cfg))
		const url = text.match(/^\s*url:\s*(['"])(.*?)\1/m)?.[2]
		const baseUrl = text.match(/^\s*baseUrl:\s*(['"])(.*?)\1/m)?.[2]
		out.push(
			url === site.origin && baseUrl === site.baseUrl
				? { check: 'config url/baseUrl match docs settings', status: 'ok' }
				: {
						check: 'config url/baseUrl match docs settings',
						status: 'fail',
						detail: `${cfg} has ${url}${baseUrl}, expected ${site.origin}${site.baseUrl}`,
					}
		)
	}
	{
		const wf = '.github/workflows/docs.yml'
		const has = await exists(at(wf))
		const uses = has
			? (await read(at(wf))).match(/rtorcato\/repo-tooling\/\S*?(docs-deploy[\w-]*)\.yml@/)?.[1]
			: undefined
		const want = { github: 'docs-deploy', cloudflare: 'docs-deploy-cloudflare', none: undefined }[
			site.deploy
		]
		const check = `${wf} matches deploy: ${site.deploy}`
		out.push(
			uses === want || (!want && !has)
				? { check, status: 'ok' }
				: {
						check,
						status: 'fail',
						detail: want
							? `${has ? `calls ${uses ?? 'no repo-tooling workflow'}` : 'missing'}, expected ${want}.yml`
							: 'deploy is none but a docs workflow exists',
					}
		)
	}

	// Pinned, not @main: the reusable workflow runs with pages/id-token write (#65).
	const workflow = '.github/workflows/docs.yml'
	if (await exists(at(workflow))) {
		const refs = [...(await read(at(workflow))).matchAll(/rtorcato\/repo-tooling\/\S+@(\S+)/g)]
		const stray = refs.map((m) => m[1]).filter((ref) => ref !== REPO_TOOLING_REF)
		out.push(
			stray.length
				? {
						check: `${workflow} pins repo-tooling@${REPO_TOOLING_REF}`,
						status: 'warn',
						detail: `references repo-tooling at ${[...new Set(stray)].join(', ')} — pin it to @${REPO_TOOLING_REF}`,
					}
				: { check: `${workflow} pins repo-tooling@${REPO_TOOLING_REF}`, status: 'ok' }
		)
	}

	const tsconfig = at(`${DOCS_APP}/tsconfig.json`)
	if (await exists(tsconfig)) {
		const legacy = /"baseUrl"\s*:|"moduleResolution"\s*:\s*"node(10)?"/i.test(
			(await read(tsconfig)).replace(/^\s*\/\/.*$/gm, '')
		)
		out.push(
			legacy
				? {
						check: 'tsconfig is TS 7-ready',
						status: 'fail',
						detail: 'baseUrl / moduleResolution: node were removed in TypeScript 7',
					}
				: { check: 'tsconfig is TS 7-ready', status: 'ok' }
		)
	}

	// The config points at these; brand/ existing means they should have been synced in.
	if (await exists(at('brand'))) {
		for (const f of DOCS_ASSETS) {
			const rel = `${DOCS_APP}/static/img/${f}`
			out.push(
				(await exists(at(rel)))
					? { check: rel, status: 'ok' }
					: {
							check: rel,
							status: 'warn',
							detail:
								'missing — render it with `npx @rtorcato/brand-kit`, then re-run `shared-docs init`',
						}
			)
		}
	}
	out.push(...(await sidebarChecks(dir, pkg)))
	return out
}

const SKIP_DIRS = new Set(['node_modules', 'api', 'build', '.docusaurus'])

async function markdownFiles(dir: string): Promise<string[]> {
	const out: string[] = []
	for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
		const full = path.join(dir, e.name)
		if (e.isDirectory()) {
			if (!SKIP_DIRS.has(e.name)) out.push(...(await markdownFiles(full)))
		} else if (/\.mdx?$/.test(e.name)) out.push(full)
	}
	return out
}

/** Sidebar structure rules for CLI and Review pages (#231). Warns only; never fails. */
async function sidebarChecks(dir: string, pkg: Record<string, unknown> | null): Promise<Check[]> {
	const out: Check[] = []
	const docs = path.join(dir, DOCS_APP, 'docs')
	const files = await markdownFiles(docs)
	const sidebars = (await exists(path.join(dir, DOCS_APP, 'sidebars.ts')))
		? await read(path.join(dir, DOCS_APP, 'sidebars.ts'))
		: ''
	const labelled = (text: string, label: string) =>
		new RegExp(`^\\s*sidebar_label:\\s*["']?${label}["']?\\s*$`, 'mi').test(text)

	if (binCommands(pkg).length) {
		const check = 'a docs page is labelled CLI in the sidebar'
		let has = /label:\s*['"]CLI['"]/.test(sidebars)
		for (const f of files) if (!has && labelled(await read(f), 'CLI')) has = true
		out.push(
			has
				? { check, status: 'ok' }
				: {
						check,
						status: 'warn',
						detail: `package.json has a bin but no doc has sidebar_label: CLI — add ${DOCS_APP}/docs/cli.md (\`shared-docs init\` writes a stub)`,
					}
		)
	}

	const hasReviewSection = /label:\s*['"]Review['"]/.test(sidebars)
	for (const f of files.filter((f) => /^review/i.test(path.basename(f)))) {
		const rel = path.relative(dir, f)
		const text = await read(f)
		let inSection = hasReviewSection || labelled(text, 'Review')
		const cat = path.join(path.dirname(f), '_category_.json')
		if (!inSection && (await exists(cat)))
			inSection = /"label"\s*:\s*"Review"/.test(await read(cat))
		out.push(
			inSection
				? { check: `${rel} is in a Review section`, status: 'ok' }
				: {
						check: `${rel} is in a Review section`,
						status: 'warn',
						detail:
							'put review pages in a top-level Review sidebar section, between Skills and Guides',
					}
		)
		const image = /!\[[^\]]*\]\(|<img\b|\.(png|jpe?g|webp|gif|svg|avif)\b/i.test(text)
		out.push(
			image
				? { check: `${rel} has an image`, status: 'ok' }
				: {
						check: `${rel} has an image`,
						status: 'warn',
						detail: 'a review page shows a screenshot of the review UI',
					}
		)
	}
	return out
}
