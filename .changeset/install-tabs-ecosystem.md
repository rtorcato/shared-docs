---
'@rtorcato/shared-docs': minor
---

`InstallTabs` takes an `ecosystem` option (`'js'` default, `'gradle'`, `'go'`,
`'python'`, `'rust'`) for Gradle, Go, Python and Rust install tabs, with optional
`version`, `module` and `alias` props. File tabs (Gradle files, `go.mod`,
`Cargo.toml`) show the file name and a copy button instead of the `$` prompt.
With no `ecosystem` set it renders exactly the npm/pnpm/yarn/bun tabs as before.
