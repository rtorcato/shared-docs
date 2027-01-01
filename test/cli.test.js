// End-to-end: run the built CLI against a throwaway repo.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { FAMILY } from '../dist/family.js'

const cli = new URL('../dist/cli/index.js', import.meta.url).pathname
const run = (dir, ...args) => spawnSync('node', [cli, ...args, '--dir', dir], { encoding: 'utf8' })

function repo() {
	const dir = mkdtempSync(join(tmpdir(), 'shared-docs-'))
	writeFileSync(
		join(dir, 'package.json'),
		JSON.stringify({ name: '@rtorcato/api-common', description: 'x' })
	)
	return dir
}

test('init scaffolds a site wired to shared-docs, and is idempotent', () => {
	const dir = repo()
	const first = JSON.parse(run(dir, 'init', '--json', '--yes').stdout)
	assert.ok(first.written.includes('apps/docs/docusaurus.config.ts'))
	const config = readFileSync(join(dir, 'apps/docs/docusaurus.config.ts'), 'utf8')
	assert.match(config, /projectFamilyItems/)
	assert.match(config, /copyright: footerCopyright\(\)/)
	assert.match(config, /'@rtorcato\/shared-docs\/docusaurus',/)
	// #180: without width the pillar grid sizes to one row and scrolls sideways on phones.
	const homeCss = readFileSync(join(dir, 'apps/docs/src/pages/index.module.css'), 'utf8')
	assert.match(homeCss, /\.pillars \{[^}]*width: 100%;/)
	assert.deepEqual(JSON.parse(run(dir, 'init', '--json').stdout).written, [])
})

test('doctor still accepts plain copyright() and warns when the plugin is missing', () => {
	const dir = repo()
	run(dir, 'init')
	const cfgPath = join(dir, 'apps/docs/docusaurus.config.ts')
	writeFileSync(
		cfgPath,
		readFileSync(cfgPath, 'utf8')
			.replaceAll('footerCopyright', 'copyright')
			.replace("\t\t'@rtorcato/shared-docs/docusaurus',\n", '')
	)
	const r = run(dir, 'doctor', '--json')
	assert.equal(r.status, 0)
	const check = JSON.parse(r.stdout).checks.find(
		(c) => c.check === 'config uses copyright() or footerCopyright()'
	)
	assert.equal(check.status, 'ok')
	const plugin = JSON.parse(r.stdout).checks.find(
		(c) => c.check === 'config adds the shared-docs docusaurus plugin'
	)
	assert.equal(plugin.status, 'warn')
})

test('doctor passes after init and fails on drift; --json is parseable', () => {
	const dir = repo()
	run(dir, 'init')
	const ok = run(dir, 'doctor', '--json')
	assert.equal(ok.status, 0)
	writeFileSync(join(dir, 'apps/docs/docusaurus.config.ts'), 'export default {}\n')
	const bad = run(dir, 'doctor', '--json')
	assert.equal(bad.status, 1)
	assert.ok(JSON.parse(bad.stdout).checks.some((c) => c.status === 'fail'))
})

test('docs.yml pins repo-tooling; doctor warns on @main and --update leaves it', () => {
	const dir = repo()
	run(dir, 'init')
	const wf = join(dir, '.github/workflows/docs.yml')
	assert.match(readFileSync(wf, 'utf8'), /docs-deploy\.yml@v\d+\.\d+\.\d+\n/)
	const pin = (c) => c.check.startsWith('.github/workflows/docs.yml pins')
	assert.equal(JSON.parse(run(dir, 'doctor', '--json').stdout).checks.find(pin).status, 'ok')
	const unpinned = readFileSync(wf, 'utf8').replace(/docs-deploy\.yml@\S+/, 'docs-deploy.yml@main')
	writeFileSync(wf, unpinned)
	assert.equal(JSON.parse(run(dir, 'doctor', '--json').stdout).checks.find(pin).status, 'warn')
	run(dir, 'init', '--update')
	assert.equal(readFileSync(wf, 'utf8'), unpinned)
})

test('init --update replaces a drifted shipped asset but not the config', () => {
	const dir = repo()
	run(dir, 'init')
	const theme = join(dir, 'apps/docs/src/css/theme.css')
	const cfg = join(dir, 'apps/docs/docusaurus.config.ts')
	const shipped = readFileSync(theme, 'utf8')
	writeFileSync(theme, '/* drifted */\n')
	writeFileSync(cfg, 'export default {}\n')
	assert.deepEqual(JSON.parse(run(dir, 'init', '--json').stdout).written, [])
	const { written } = JSON.parse(run(dir, 'init', '--update', '--json').stdout)
	assert.deepEqual(written, ['apps/docs/src/css/theme.css'])
	assert.equal(readFileSync(theme, 'utf8'), shipped)
	assert.equal(readFileSync(cfg, 'utf8'), 'export default {}\n')
})

test('init self-hosts Geist: fonts are written and nothing loads from Google Fonts (#219)', () => {
	const dir = repo()
	run(dir, 'init')
	const css = join(dir, 'apps/docs/src/css')
	const tokens = readFileSync(join(css, '_jt-tokens.css'), 'utf8')
	assert.match(tokens, /@import "\.\/_jt-fonts\.css"/)
	assert.doesNotMatch(tokens, /googleapis/)
	const fonts = readFileSync(join(css, '_jt-fonts.css'), 'utf8')
	assert.match(fonts, /font-display: swap/)
	assert.ok(existsSync(join(css, 'fonts/Geist-400.woff2')))
	assert.ok(existsSync(join(css, 'fonts/GeistMono-600.woff2')))
})

test("init --update leaves a Changesets repo's sync-changelog.mjs alone (#207)", () => {
	const dir = repo()
	run(dir, 'init')
	mkdirSync(join(dir, '.changeset'))
	const sync = join(dir, 'scripts/sync-changelog.mjs')
	writeFileSync(sync, '// changesets-aware\n')
	const { written } = JSON.parse(run(dir, 'init', '--update', '--json').stdout)
	assert.ok(!written.includes('scripts/sync-changelog.mjs'))
	assert.equal(readFileSync(sync, 'utf8'), '// changesets-aware\n')
})

test('brand is a deprecated alias that points at brand-kit and exits 0', () => {
	const dir = repo()
	const r = run(dir, 'brand')
	assert.equal(r.status, 0)
	assert.match(r.stderr, /npx @rtorcato\/brand-kit/)
})

test('init copies brand-kit output into apps/docs, and doctor checks it', () => {
	const dir = repo()
	mkdirSync(join(dir, 'brand'))
	writeFileSync(join(dir, 'brand/favicon.svg'), '<svg/>')
	const { written } = JSON.parse(run(dir, 'init', '--json').stdout)
	assert.ok(written.includes('apps/docs/static/img/favicon.svg'))
	const { checks } = JSON.parse(run(dir, 'doctor', '--json').stdout)
	assert.equal(checks.find((c) => c.check === 'apps/docs/static/img/favicon.svg')?.status, 'ok')
	assert.ok(!checks.some((c) => c.check.startsWith('brand/')))
})

test('doctor skips the docs checks when apps/docs is absent', () => {
	const r = run(repo(), 'doctor', '--json')
	assert.equal(r.status, 0)
	assert.deepEqual(
		JSON.parse(r.stdout).checks.map((c) => c.status),
		['warn']
	)
})

test("init writes the family entry's lightAccent in light mode (#240)", () => {
	const { accent, lightAccent } = FAMILY.find((m) => m.name === '@rtorcato/py-common')
	const accents = (...args) => {
		const dir = mkdtempSync(join(tmpdir(), 'shared-docs-'))
		writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: '@rtorcato/py-common' }))
		run(dir, 'init', ...args)
		const css = readFileSync(join(dir, 'apps/docs/src/css/custom.css'), 'utf8')
		return [...css.matchAll(/--jt-accent: (#\w+);/g)].map((m) => m[1])
	}
	assert.deepEqual(accents(), [lightAccent, accent])
	// the flag still beats the entry
	assert.deepEqual(accents('--accent', '#123456'), ['#123456', '#123456'])
})

test('a bad --accent is rejected', () => {
	assert.equal(run(repo(), 'init', '--accent', 'red').status, 1)
})

test('init reads config.docs from .repo-tooling.json; flags override; doctor follows', () => {
	const dir = repo()
	writeFileSync(
		join(dir, '.repo-tooling.json'),
		JSON.stringify({
			record: { config: { docs: { url: 'https://docs.example.com/x/', deploy: 'cloudflare' } } },
		})
	)
	run(dir, 'init')
	const cfg = readFileSync(join(dir, 'apps/docs/docusaurus.config.ts'), 'utf8')
	assert.match(cfg, /url: 'https:\/\/docs\.example\.com'/)
	assert.match(cfg, /baseUrl: '\/x\/'/)
	const wf = readFileSync(join(dir, '.github/workflows/docs.yml'), 'utf8')
	assert.match(wf, /docs-deploy-cloudflare\.yml@v/)
	assert.match(wf, /base-path: '\/x\/'/)
	assert.match(wf, /route: 'docs\.example\.com\/x\/\*'/)
	assert.match(wf, /CLOUDFLARE_API_TOKEN/)
	assert.equal(run(dir, 'doctor', '--json').status, 0)
	// a flag beats the file, and doctor flags the drift
	assert.equal(run(dir, 'doctor', '--json', '--deploy', 'github').status, 1)

	const none = repo()
	run(none, 'init', '--deploy', 'none')
	assert.throws(() => readFileSync(join(none, '.github/workflows/docs.yml')))
	assert.equal(run(repo(), 'init', '--deploy', 'bogus').status, 1)
})

test('init scaffolds cli.md and a homepage link only when the package has a bin (#231)', () => {
	const none = repo()
	run(none, 'init')
	assert.ok(!existsSync(join(none, 'apps/docs/docs/cli.md')))
	const dir = mkdtempSync(join(tmpdir(), 'shared-docs-'))
	writeFileSync(
		join(dir, 'package.json'),
		JSON.stringify({ name: '@rtorcato/x-ai', description: 'x', bin: { 'x-ai': './cli.js' } })
	)
	run(dir, 'init')
	const cli = readFileSync(join(dir, 'apps/docs/docs/cli.md'), 'utf8')
	assert.match(cli, /sidebar_label: CLI/)
	assert.match(cli, /## `x-ai`/)
	assert.match(readFileSync(join(dir, 'apps/docs/src/pages/index.tsx'), 'utf8'), /to="\/docs\/cli"/)
	const checks = JSON.parse(run(dir, 'doctor', '--json').stdout).checks
	assert.equal(checks.find((c) => c.check.includes('labelled CLI')).status, 'ok')
	rmSync(join(dir, 'apps/docs/docs/cli.md'))
	const warn = JSON.parse(run(dir, 'doctor', '--json').stdout).checks.find((c) =>
		c.check.includes('labelled CLI')
	)
	assert.equal(warn.status, 'warn')
	assert.equal(run(dir, 'doctor', '--json').status, 0)
})

test('doctor warns on a review page outside a Review section or without an image (#231)', () => {
	const dir = repo()
	run(dir, 'init')
	writeFileSync(join(dir, 'apps/docs/docs/review.md'), '# Review\n\nNo picture.\n')
	const find = (n) =>
		JSON.parse(run(dir, 'doctor', '--json').stdout).checks.find((c) => c.check.endsWith(n))
	assert.equal(find('review.md is in a Review section').status, 'warn')
	assert.equal(find('review.md has an image').status, 'warn')
	writeFileSync(join(dir, 'apps/docs/docs/review.md'), '# Review\n\n![UI](/img/review.png)\n')
	const sb = join(dir, 'apps/docs/sidebars.ts')
	writeFileSync(
		sb,
		readFileSync(sb, 'utf8').replace(
			"docs: [{ type: 'autogenerated', dirName: '.' }]",
			"docs: [{ type: 'autogenerated', dirName: '.' }, { type: 'category', label: 'Review', items: ['review'] }]"
		)
	)
	assert.equal(find('review.md has an image').status, 'ok')
	assert.equal(find('review.md is in a Review section').status, 'ok')
})
