// Each -ai repo's brand/favicon.svg, minified (comments, <title> and ARIA
// dropped: the card renders it as a decorative <img alt="">). Bundled here so
// <AiSkills> works on a site that can't reach the repo's own docs site, and
// kept out of family.ts so the root bundle every sibling site loads stays small.
// Keyed by FamilyMember.name. A new -ai repo with no entry here gets a plain
// accent tile, so add its favicon when you add it to FAMILY.

export const AI_ICONS: Record<string, string> = {
	'@rtorcato/repo-ai':
		"<svg viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'><rect width='32' height='32' rx='8' fill='#f472b6'/><svg x='6.72' y='6.72' width='18.56' height='18.56' viewBox='0 0 24 24' fill='none' stroke='#0A0E16' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 8V4H8'/><rect width='16' height='12' x='4' y='8' rx='2'/><path d='M2 14h2'/><path d='M20 14h2'/><path d='M15 13v2'/><path d='M9 13v2'/></svg></svg>",
	'video-ai':
		"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#818cf8'/><svg x='6.72' y='6.72' width='18.56' height='18.56' viewBox='0 0 24 24' fill='none' stroke='#0A0E16' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z'/><path d='m6.2 5.3 3.1 3.9'/><path d='m12.4 3.4 3.1 4'/><path d='M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z'/></svg></svg>",
	'design-ai':
		"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect x='.5' y='.5' width='31' height='31' rx='7.5' fill='#e4e4e7' stroke='#a1a1aa' stroke-opacity='.55'/><svg x='6.72' y='6.72' width='18.56' height='18.56' viewBox='0 0 24 24' fill='none' stroke='#18181b' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18'/><path d='M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z'/><path d='m3 3 6.586 6.586'/><circle cx='11' cy='11' r='2'/></svg></svg>",
	'print3d-ai':
		"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect x='.5' y='.5' width='31' height='31' rx='7.5' fill='#f43f5e' stroke='#be123c' stroke-opacity='.55'/><svg x='6.72' y='6.72' width='18.56' height='18.56' viewBox='0 0 24 24' fill='none' stroke='#18181b' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M7 2h10v5H7z'/><path d='M10 7l2 3 2-3'/><path d='M12 14h8'/><path d='M4 18h16'/><path d='M4 22h16'/></svg></svg>",
	'sound-ai':
		"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect x='.5' y='.5' width='31' height='31' rx='7.5' fill='#a855f7' stroke='#7e22ce' stroke-opacity='.55'/><svg x='6.72' y='6.72' width='18.56' height='18.56' viewBox='0 0 24 24' fill='none' stroke='#18181b' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 10v4'/><path d='M8 6v12'/><path d='M12 3v18'/><path d='M16 7v10'/><path d='M20 10v4'/></svg></svg>",
}
