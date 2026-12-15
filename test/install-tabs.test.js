import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ECOSYSTEMS } from '../dist/components/installTabsData.js'

const ctx = { pkg: 'p', version: '1.2.3', module: 'p', alias: 'a' }
const tabs = (eco, over = {}) => ECOSYSTEMS[eco].tabs({ ...ctx, ...over })

test('js tabs are unchanged: npm, pnpm, yarn, bun with the same commands', () => {
	const t = tabs('js', { pkg: '@rtorcato/cf-common' })
	assert.deepEqual(
		t.map((x) => [x.id, x.label, x.kind, x.text]),
		[
			['npm', 'npm', 'cmd', 'npm install @rtorcato/cf-common'],
			['pnpm', 'pnpm', 'cmd', 'pnpm add @rtorcato/cf-common'],
			['yarn', 'yarn', 'cmd', 'yarn add @rtorcato/cf-common'],
			['bun', 'bun', 'cmd', 'bun add @rtorcato/cf-common'],
		]
	)
	assert.equal(ECOSYSTEMS.js.label, 'Package manager')
})

test('gradle has three file tabs with the file names from the spec', () => {
	const t = tabs('gradle', {
		pkg: 'dev.torcato.android:common',
		version: '0.1.0',
		alias: 'android-common',
	})
	assert.deepEqual(
		t.map((x) => [x.label, x.kind, x.file]),
		[
			['Kotlin DSL', 'file', 'build.gradle.kts'],
			['Groovy', 'file', 'build.gradle'],
			['Version catalog', 'file', 'gradle/libs.versions.toml'],
		]
	)
	assert.equal(
		t[0].text,
		'dependencies {\n    implementation("dev.torcato.android:common:0.1.0")\n}'
	)
	assert.equal(
		t[1].text,
		"dependencies {\n    implementation 'dev.torcato.android:common:0.1.0'\n}"
	)
	assert.equal(
		t[2].text,
		'[versions]\nandroid-common = "0.1.0"\n\n[libraries]\nandroid-common = { module = "dev.torcato.android:common", version.ref = "android-common" }'
	)
})

test('go has a go get command tab and a go.mod file tab', () => {
	const t = tabs('go', { pkg: 'github.com/x/y/env', module: 'github.com/x/y', version: '0.1.0' })
	assert.deepEqual(
		t.map((x) => [x.label, x.kind, x.file]),
		[
			['go get', 'cmd', undefined],
			['go.mod', 'file', 'go.mod'],
		]
	)
	assert.equal(t[0].text, 'go get github.com/x/y/env@latest')
	assert.equal(t[1].text, 'require github.com/x/y v0.1.0')
})

test('python has uv, pip and poetry command tabs', () => {
	assert.deepEqual(
		tabs('python', { pkg: 'py-common' }).map((x) => x.text),
		['uv add py-common', 'pip install py-common', 'poetry add py-common']
	)
})

test('rust has a cargo add command tab and a Cargo.toml file tab', () => {
	const t = tabs('rust', { pkg: 'rc-env', version: '0.1' })
	assert.equal(t[0].text, 'cargo add rc-env')
	assert.equal(t[0].kind, 'cmd')
	assert.equal(t[1].file, 'Cargo.toml')
	assert.equal(t[1].text, '[dependencies]\nrc-env = "0.1"')
})

test('every tab id is unique within its ecosystem, and file tabs name their file', () => {
	for (const eco of Object.keys(ECOSYSTEMS)) {
		const t = tabs(eco)
		assert.equal(new Set(t.map((x) => x.id)).size, t.length, eco)
		for (const x of t) if (x.kind === 'file') assert.ok(x.file, `${eco}/${x.id}`)
	}
})
