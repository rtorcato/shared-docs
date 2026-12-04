import Link from '@docusaurus/Link'
import type { ReactElement, ReactNode } from 'react'
import { type IconName, renderIcon } from './icons.js'
import styles from './NextSteps.module.css'

export type NextStep = {
	/** Doc path or URL. */
	to: string
	title: string
	/** One muted line under the title. */
	description?: ReactNode
	/** A built-in lucide glyph name, or your own node. Defaults to `book`. */
	icon?: IconName | ReactNode
}

/** "Next steps": a two-column grid of link cards that closes a docs page. */
export default function NextSteps({ items }: { items: NextStep[] }): ReactElement {
	return (
		<nav className={styles.grid} aria-label="Next steps">
			{items.map((item) => (
				<Link key={item.to} to={item.to} className={styles.card}>
					<span className={styles.icon} aria-hidden="true">
						{renderIcon(item.icon ?? 'book')}
					</span>
					<span className={styles.text}>
						<span className={styles.title}>
							{item.title} <span aria-hidden="true">→</span>
						</span>
						{item.description ? <span className={styles.desc}>{item.description}</span> : null}
					</span>
				</Link>
			))}
		</nav>
	)
}
