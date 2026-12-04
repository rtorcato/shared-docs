import type { ReactElement } from 'react'
import { formatDownloads } from '../npm.js'
import styles from './Pills.module.css'

export type PillsProps = {
	/** The published version, e.g. "1.20.0". Rendered as the accent pill. */
	version: string
	/** Monthly npm downloads, fetched at build time (see `fetchMonthlyDownloads`). Omit or pass null to hide the pill. */
	downloads?: number | null
	/** SPDX licence id, e.g. "MIT". */
	license?: string
	/** Supported Node range, e.g. ">=22". */
	node?: string
	/** Module format, e.g. "ESM". */
	format?: string
	/** Runtime dependency count. */
	deps?: number
}

/** The meta-pill row under a docs page's lead: version, downloads, licence, Node, format, deps. */
export default function Pills({ version, downloads, license, node, format, deps }: PillsProps): ReactElement {
	const rest = [
		downloads != null && downloads >= 0 ? `${formatDownloads(downloads)}/month` : null,
		license,
		node ? `Node ${node}` : null,
		format,
		deps != null ? `${deps} ${deps === 1 ? 'dependency' : 'dependencies'}` : null,
	].filter((v): v is string => Boolean(v))
	return (
		<ul className={styles.pills}>
			<li className={`${styles.pill} ${styles.accent}`}>
				<span className={styles.dot} aria-hidden="true" />v{version.replace(/^v/, '')}
			</li>
			{rest.map((text) => (
				<li key={text} className={styles.pill}>
					{text}
				</li>
			))}
		</ul>
	)
}
