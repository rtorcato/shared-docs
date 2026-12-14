// Tests run against the built output, not src/ — dist/ is what consumers get,
// and index.js is pure data with no React or CSS, so plain node runs it.
// ponytail: node:test over a test framework — no transform step, no devDep.
// Reach for vitest if a component ever needs rendering.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
	FAMILY,
	GITHUB_PROFILE,
	aiSkills,
	HOME,
	copyright,
	footerCopyright,
	label,
	projectFamilyItems,
	siblings,
} from '../dist/index.js'

test('siblings() drops the named member', () => {
	const self = '@rtorcato/js-common'
	const rest = siblings(self)
	assert.equal(rest.length, FAMILY.length - 1)
	assert.ok(!rest.some((m) => m.name === self))
})

test('siblings() returns the full list for a name not in FAMILY', () => {
	// Documenting the trap, not endorsing it: a consumer that typos its own
	// package name silently renders itself in its own "Sibling projects" grid.
	assert.deepEqual(siblings('@rtorcato/js-comon'), FAMILY)
})

test('FAMILY never lists shared-docs', () => {
	// The docs sites render FAMILY into their nav, footer and landing grid.
	assert.ok(!FAMILY.some((m) => m.name === '@rtorcato/shared-docs'))
})

test('label() strips the scope, and leaves an unscoped name alone', () => {
	assert.equal(label({ name: '@rtorcato/api-common' }), 'api-common')
	assert.equal(label({ name: 'example-pkg' }), 'example-pkg')
})

test('projectFamilyItems() covers every member', () => {
	const items = projectFamilyItems()
	assert.equal(items.length, FAMILY.length)
	assert.deepEqual(
		items,
		FAMILY.map((m) => ({ label: label(m), href: m.href }))
	)
})

test('every FamilyMember is well formed', () => {
	const names = new Set()
	for (const m of FAMILY) {
		const at = `FAMILY entry ${m.name}`
		assert.ok(m.name, 'every entry has a name')
		assert.ok(!names.has(m.name), `${at}: duplicate name`)
		names.add(m.name)

		assert.ok(m.tagline?.length > 0, `${at}: empty tagline`)
		assert.match(m.href, /^https:\/\/\S+$/, `${at}: href must be an https URL`)
		assert.ok(['Docs', 'GitHub'].includes(m.dest), `${at}: dest is "${m.dest}"`)
		assert.equal(
			m.dest === 'GitHub',
			m.href.startsWith('https://github.com/'),
			`${at}: dest "${m.dest}" disagrees with href ${m.href}`
		)
		assert.match(m.accent, /^#[0-9a-f]{6}$/i, `${at}: accent must be a 6-digit hex`)
		if (m.lightAccent !== undefined)
			assert.match(m.lightAccent, /^#[0-9a-f]{6}$/i, `${at}: lightAccent must be a 6-digit hex`)
		if (m.status !== undefined) {
			assert.equal(m.status, 'pre-v1', `${at}: status is "${m.status}"`)
			assert.equal(m.dest, 'GitHub', `${at}: a pre-v1 member has no docs site to link`)
		}
	}
	// ponytail: shape only — no network. #7 was about hrefs going dead, but
	// fetching ten URLs makes CI fail on someone else's outage. Add a scheduled
	// link-check workflow if the drift recurs.
})

test('copyright() names the framework and the current year', () => {
	const year = new Date().getFullYear()
	assert.equal(copyright(), `Copyright © ${year} Richard Torcato. Built with Docusaurus.`)
	assert.match(copyright('Fumadocs'), /Built with Fumadocs\.$/)
	assert.equal(GITHUB_PROFILE, 'https://github.com/rtorcato')
})

test('HOME is the one torcato.dev link', () => {
	assert.deepEqual(HOME, { label: 'torcato.dev', href: 'https://torcato.dev' })
})

test('footerCopyright() puts the home link next to copyright(), not inside it', () => {
	const html = footerCopyright('Fumadocs')
	assert.ok(html.includes('href="https://torcato.dev">← torcato.dev</a>'))
	assert.ok(html.endsWith(copyright('Fumadocs')))
	assert.ok(!copyright().includes('torcato.dev'))
})

test('footerCopyright() adds the Buy me a coffee link, opening in a new tab', () => {
	const html = footerCopyright()
	assert.ok(
		html.includes(
			'href="https://buymeacoffee.com/rtorcato" target="_blank" rel="noopener noreferrer" aria-label="Buy me a coffee (opens in new tab)"'
		)
	)
	assert.ok(!copyright().includes('buymeacoffee'))
})

test('aiSkills() is the group: ai entries, in FAMILY order, each with a short tagline', () => {
	const ai = aiSkills()
	assert.deepEqual(
		ai.map((m) => label(m)),
		['repo-ai', 'video-ai', 'design-ai', 'print3d-ai', 'sound-ai']
	)
	for (const m of ai) assert.ok(m.short?.length > 0, `${m.name}: missing short`)
	for (const m of FAMILY.filter((m) => m.group !== 'ai'))
		assert.equal(m.short, undefined, `${m.name}: short is only read by <AiSkills>`)
})

test('every aiSkills() entry has a bundled icon', async () => {
	const { AI_ICONS } = await import('../dist/components/aiIcons.js')
	for (const m of aiSkills()) assert.match(AI_ICONS[m.name] ?? '', /^<svg /, `${m.name}: no icon`)
})

// WCAG 2.x relative luminance and contrast, for the light-mode card title.
const channels = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
const luminance = (rgb) => {
	const [r, g, b] = rgb.map((c) => {
		const s = c / 255
		return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
	})
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrastOnWhite = (rgb) => 1.05 / (luminance(rgb) + 0.05)

test('every light-mode sibling card title reaches AA (4.5:1) on white', () => {
	// Siblings.module.css: lightAccent if set, else the accent mixed 55% with black.
	for (const m of FAMILY) {
		const rgb = m.lightAccent ? channels(m.lightAccent) : channels(m.accent).map((c) => c * 0.55)
		const ratio = contrastOnWhite(rgb)
		assert.ok(ratio >= 4.5, `${m.name}: light title is ${ratio.toFixed(2)}:1; set lightAccent`)
	}
})

test('the pre-v1 members are the five new -common repos, listed with the libraries', () => {
	const pre = FAMILY.filter((m) => m.status === 'pre-v1').map(label)
	assert.deepEqual(pre, ['android-common', 'ai-common', 'py-common', 'go-common', 'rust-common'])
	const names = FAMILY.map(label)
	assert.ok(names.indexOf('rust-common') < names.indexOf('repo-tooling'))
	assert.ok(names.indexOf('android-common') > names.indexOf('supabase-common'))
})
