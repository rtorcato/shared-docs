import { type ReactElement, useState } from 'react'
import { catalogAlias, type Ecosystem, ECOSYSTEMS, npmTab } from './installTabsData.js'
import styles from './InstallTabs.module.css'

export type { Ecosystem }

/** Copy / checkmark icon — shared with CommandBlock. */
export function CopyIcon({ done }: { done: boolean }): ReactElement {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.7}
			strokeLinecap="round"
			strokeLinejoin="round"
			role="img"
		>
			<title>{done ? 'Copied' : 'Copy'}</title>
			{done ? (
				<path d="M20 6 9 17l-5-5" />
			) : (
				<>
					<rect x="9" y="9" width="11" height="11" rx="2" />
					<path d="M5 15V5a2 2 0 0 1 2-2h10" />
				</>
			)}
		</svg>
	)
}

function FileIcon(): ReactElement {
	return (
		<svg
			width="13"
			height="13"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
			<path d="M14 2v4a2 2 0 0 0 2 2h4" />
		</svg>
	)
}

type InstallTabsProps = {
	/**
	 * The package to install: an npm name ("@rtorcato/cf-common"), a Gradle
	 * `group:artifact`, a Go module path, a PyPI name or a crate name.
	 */
	pkg: string
	/** Which ecosystem's tabs to show. Default `'js'`: npm / pnpm / yarn / bun. */
	ecosystem?: Ecosystem
	/**
	 * Version written into the file tabs (Gradle, `go.mod`, `Cargo.toml`). Ignored by
	 * `js` and `python`. Default `'x.y.z'`, a visible placeholder rather than a wrong number.
	 */
	version?: string
	/** `go` only: the module path in the `go.mod` tab when `pkg` is a sub-package. Default `pkg`. */
	module?: string
	/** `gradle` only: the version-catalog alias. Default: the artifact name. */
	alias?: string
}

export default function InstallTabs({
	pkg,
	ecosystem = 'js',
	version = 'x.y.z',
	module,
	alias,
}: InstallTabsProps): ReactElement {
	const eco = ECOSYSTEMS[ecosystem] ?? ECOSYSTEMS.js
	const tabs = eco.tabs({ pkg, version, module: module ?? pkg, alias: alias ?? catalogAlias(pkg) })
	const first = tabs[0] ?? npmTab({ pkg, version, module: pkg, alias: pkg })
	const [active, setActive] = useState(first.id)
	const [copied, setCopied] = useState(false)
	const tab = tabs.find((t) => t.id === active) ?? first

	async function copy() {
		try {
			await navigator.clipboard.writeText(tab.text)
		} catch {
			// Clipboard may be unavailable (e.g., insecure context) — ignore.
		}
		setCopied(true)
		setTimeout(() => setCopied(false), 1300)
	}

	const copyButton = (
		<button
			type="button"
			className={styles.copy}
			onClick={copy}
			aria-label={
				copied ? 'Copied' : tab.kind === 'file' ? `Copy ${tab.file}` : 'Copy install command'
			}
			data-copied={copied}
		>
			<CopyIcon done={copied} />
		</button>
	)

	return (
		<div className={styles.wrap}>
			<div className={styles.tabs} role="tablist" aria-label={eco.label}>
				{tabs.map((t) => (
					<button
						key={t.id}
						type="button"
						role="tab"
						aria-selected={tab.id === t.id}
						className={tab.id === t.id ? styles.tabActive : styles.tab}
						onClick={() => {
							setActive(t.id)
							setCopied(false)
						}}
					>
						{t.label}
					</button>
				))}
			</div>
			{tab.kind === 'file' ? (
				<div className={styles.file}>
					<div className={styles.fileHead}>
						<FileIcon />
						<span className={styles.fileName}>{tab.file}</span>
						{copyButton}
					</div>
					<pre className={styles.fileBody}>
						<code>{tab.text}</code>
					</pre>
				</div>
			) : (
				<div className={styles.cmdRow}>
					<span className={styles.prompt} aria-hidden>
						$
					</span>
					<code className={styles.cmd}>{tab.text}</code>
					{copyButton}
				</div>
			)}
		</div>
	)
}
