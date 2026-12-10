// Writes lib/page-dates.json: the date each sitemap URL's content last changed,
// read from git history, so the sitemap can tell Google which pages changed.
// Run it locally with full history (Vercel clones shallow) after changing page content:
//   node scripts/generate-page-dates.mjs
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

// Last change date per `slug: '...'` block in a content file, from each commit's changed lines.
function slugDates(path) {
  const dates = {}
  const commits = git('log', '--format=%H %cs', '--', path).trim().split('\n').filter(Boolean).reverse()
  for (const line of commits) {
    const [hash, date] = line.split(' ')
    const lines = git('show', `${hash}:${path}`).split('\n')
    const starts = []
    lines.forEach((text, index) => {
      const match = text.match(/slug: '([^']+)'/)
      if (match) starts.push([index + 1, match[1]])
    })
    const diff = git('show', '-U0', '--format=', hash, '--', path)
    for (const hunk of diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)) {
      const first = Number(hunk[1])
      const count = Math.max(Number(hunk[2] ?? 1), 1)
      for (let lineNumber = first; lineNumber < first + count; lineNumber++) {
        let current
        for (const [start, slug] of starts) {
          if (start <= lineNumber + 3) current = slug
          else break
        }
        if (current) dates[current] = date
      }
    }
  }
  return dates
}

const lastChange = (...paths) => git('log', '-1', '--format=%cs', '--', ...paths).trim()

const dates = {
  '/': lastChange('app/page.tsx', 'components/home'),
  '/work': lastChange('app/work/page.tsx', 'lib/projects.ts'),
  '/services': lastChange('app/services/page.tsx', 'lib/services.ts'),
  '/capabilities': lastChange('app/capabilities', 'lib/capabilities.ts'),
  '/studio': lastChange('app/studio'),
  '/research': lastChange('app/research/page.tsx', 'lib/editorial.ts'),
  '/faq': lastChange('app/faq', 'lib/faq-content.json', 'lib/faq-content.ts'),
  '/ai-visibility-check': lastChange('app/ai-visibility-check', 'lib/ai-visibility.ts'),
  '/tiktok-shop': lastChange('app/tiktok-shop'),
}
for (const [slug, date] of Object.entries(slugDates('lib/projects.ts'))) dates[`/work/${slug}`] = date
for (const [slug, date] of Object.entries(slugDates('lib/services.ts'))) dates[`/services/${slug}`] = date
for (const [slug, date] of Object.entries(slugDates('lib/editorial.ts'))) dates[`/research/${slug}`] = date
for (const [slug, date] of Object.entries(slugDates('lib/calculators.ts'))) dates[`/research/${slug}`] = date

const sorted = Object.fromEntries(Object.entries(dates).filter(([, date]) => date).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(new URL('../lib/page-dates.json', import.meta.url), `${JSON.stringify(sorted, null, 2)}\n`)
console.log(`Wrote ${Object.keys(sorted).length} page dates.`)
