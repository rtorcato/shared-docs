import Link from '@docusaurus/Link'
import type { CSSProperties, ReactElement } from 'react'
import { aiSkills, label } from '../index.js'
import styles from './AiSkills.module.css'
import { AI_ICONS } from './aiIcons.js'

type AiSkillsProps = {
	/** The site's own repo, highlighted and not linked: "print3d-ai" or "@rtorcato/repo-ai" both work. */
	self: string
}

/** The "Part of the -ai skills" row: one card per `group: 'ai'` entry in `FAMILY`. */
export default function AiSkills({ self }: AiSkillsProps): ReactElement {
	return (
		<section className={styles.section}>
			<h2 className={styles.h2}>Part of the -ai skills</h2>
			<p className={styles.sub}>
				Agent skills from torcato.dev. Each one installs with <code>npx skills add</code>.
			</p>
			<div className={styles.grid}>
				{aiSkills().map((s) => {
					const name = label(s)
					const isSelf = s.name === self || name === self
					const icon = AI_ICONS[s.name]
					const body = (
						<>
							{icon ? (
								<img
									className={styles.icon}
									src={`data:image/svg+xml,${encodeURIComponent(icon)}`}
									alt=""
									width={40}
									height={40}
								/>
							) : (
								<span className={styles.icon} aria-hidden="true" />
							)}
							<div className={styles.text}>
								<div className={styles.name}>{name}</div>
								<p className={styles.desc}>{s.short ?? s.tagline}</p>
							</div>
							{!isSelf && <div className={styles.dest}>{s.dest} ↗</div>}
						</>
					)
					const style = { '--ai-accent': s.accent } as CSSProperties
					return isSelf ? (
						<div
							key={s.name}
							className={`${styles.card} ${styles.self}`}
							style={style}
							aria-current="page"
						>
							{body}
						</div>
					) : (
						<Link key={s.name} href={s.href} className={styles.card} style={style}>
							{body}
						</Link>
					)
				})}
			</div>
		</section>
	)
}
