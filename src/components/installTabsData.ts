// Pure data for InstallTabs — no React and no CSS import, so the tests can load it from dist/.

/** Ecosystems `InstallTabs` can render. `js` is the default and the only one that existed before. */
export type Ecosystem = 'js' | 'gradle' | 'go' | 'python' | 'rust'

/** What a tab shows. `cmd` is a shell line behind a `$` prompt; `file` is a named file body. */
export type Tab = {
	id: string
	label: string
	/** `cmd` rows get the `$` prompt; `file` rows get a file-name header instead. */
	kind: 'cmd' | 'file'
	/** Shown in the file header. Only for `kind: 'file'`. */
	file?: string
	text: string
}

export type Ctx = { pkg: string; version: string; module: string; alias: string }

// Named rather than reached for as TABS.js[0], which `noUncheckedIndexedAccess`
// widens to `Tab | undefined` — the fallbacks below have to be real values.
export const npmTab = (c: Ctx): Tab => ({
	id: 'npm',
	label: 'npm',
	kind: 'cmd',
	text: `npm install ${c.pkg}`,
})

const cmd = (id: string, text: string, label = id): Tab => ({ id, label, kind: 'cmd', text })

/** Default version-catalog alias: the artifact only, `dev.torcato.android:common` → `common`. */
export function catalogAlias(pkg: string): string {
	return (pkg.split(':')[1] ?? pkg).replace(/[^A-Za-z0-9]+/g, '-')
}

export const ECOSYSTEMS: Record<Ecosystem, { label: string; tabs: (c: Ctx) => Tab[] }> = {
	js: {
		label: 'Package manager',
		tabs: (c) => [
			npmTab(c),
			cmd('pnpm', `pnpm add ${c.pkg}`),
			cmd('yarn', `yarn add ${c.pkg}`),
			cmd('bun', `bun add ${c.pkg}`),
		],
	},
	gradle: {
		label: 'Install with',
		tabs: (c) => [
			{
				id: 'kotlin',
				label: 'Kotlin DSL',
				kind: 'file',
				file: 'build.gradle.kts',
				text: `dependencies {\n    implementation("${c.pkg}:${c.version}")\n}`,
			},
			{
				id: 'groovy',
				label: 'Groovy',
				kind: 'file',
				file: 'build.gradle',
				text: `dependencies {\n    implementation '${c.pkg}:${c.version}'\n}`,
			},
			{
				id: 'catalog',
				label: 'Version catalog',
				kind: 'file',
				file: 'gradle/libs.versions.toml',
				text: `[versions]\n${c.alias} = "${c.version}"\n\n[libraries]\n${c.alias} = { module = "${c.pkg}", version.ref = "${c.alias}" }`,
			},
		],
	},
	go: {
		label: 'Install with',
		tabs: (c) => [
			cmd('go-get', `go get ${c.pkg}@latest`, 'go get'),
			{
				id: 'go-mod',
				label: 'go.mod',
				kind: 'file',
				file: 'go.mod',
				text: `require ${c.module} v${c.version}`,
			},
		],
	},
	python: {
		label: 'Install with',
		tabs: (c) => [
			cmd('uv', `uv add ${c.pkg}`),
			cmd('pip', `pip install ${c.pkg}`),
			cmd('poetry', `poetry add ${c.pkg}`),
		],
	},
	rust: {
		label: 'Install with',
		tabs: (c) => [
			cmd('cargo-add', `cargo add ${c.pkg}`, 'cargo add'),
			{
				id: 'cargo-toml',
				label: 'Cargo.toml',
				kind: 'file',
				file: 'Cargo.toml',
				text: `[dependencies]\n${c.pkg} = "${c.version}"`,
			},
		],
	},
}
