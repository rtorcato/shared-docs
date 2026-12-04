import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import plugin from '../dist/docusaurus/index.js'

test('docusaurus plugin points at theme overrides and a stylesheet that exist in dist/', () => {
	const p = plugin()
	const theme = p.getThemePath()
	assert.ok(existsSync(path.join(theme, 'Navbar/Logo/index.js')))
	assert.ok(existsSync(path.join(theme, 'Navbar/MobileSidebar/Layout/index.js')))
	assert.ok(p.getClientModules().every(existsSync))
})

test('docusaurus plugin ships the docs-page wrappers and stylesheet', () => {
	const p = plugin()
	const theme = p.getThemePath()
	for (const f of ['CodeBlock/Layout', 'TOC', 'DocItem/Layout', 'Navbar/Search']) {
		assert.ok(existsSync(path.join(theme, f, 'index.js')), f)
	}
	assert.ok(p.getClientModules().some((m) => m.endsWith('docs-page.css')))
})

test('configureWebpack is a no-op without a site dir, and never throws', () => {
	assert.deepEqual(plugin().configureWebpack(), { resolve: { alias: {} } })
	assert.deepEqual(plugin({ siteDir: '/nonexistent' }).configureWebpack(), { resolve: { alias: {} } })
})
