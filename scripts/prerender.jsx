/**
 * Build-time prerender. Renders every route to static HTML so search engines
 * get real content, titles and canonical URLs on first load, without running
 * JavaScript. The browser still boots the normal SPA on top (createRoot).
 *
 * Runs as part of `npm run build`, after the client build has produced dist/.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from '../src/App.jsx'
import { profile } from '../src/content/profile.js'
import { projects, projectLabel } from '../src/content/projects.js'

const DIST = join(process.cwd(), 'dist')
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Keep these in step with the useSeo() calls in Home.jsx and CaseStudy.jsx.
const pages = [
  {
    path: '/',
    file: 'index.html',
    title: `${profile.name} (${profile.alternateName}) — Core Banking & Fintech Engineer`,
    description: profile.metaDescription,
  },
  ...projects.map((p) => ({
    path: `/work/${p.slug}`,
    // With cleanUrls on Vercel, /work/<slug> serves work/<slug>.html
    file: `work/${p.slug}.html`,
    title: `${projectLabel(p)} — case study | ${profile.name} (${profile.alternateName})`,
    description: p.summary,
  })),
]

function withHead(html, { path, title, description }) {
  const url = `${profile.siteUrl}${path === '/' ? '/' : path}`
  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`],
  ]
  for (const [re, rep] of swaps) {
    if (!re.test(html)) throw new Error(`head tag not found for ${path}: ${re}`)
    html = html.replace(re, rep)
  }
  return html
}

async function render(path) {
  // prerender (unlike renderToString) waits for lazy routes and Suspense.
  // progressiveChunkSize: Infinity stops React outlining large Suspense content
  // behind a "Loading…" fallback plus a swap script — crawlers need it inline.
  const { prelude } = await prerender(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}

// Not top-level await: lazy route chunks import back into this entry module,
// which would deadlock while the entry is still mid-evaluation.
async function main() {
for (const page of pages) {
  const body = await render(page.path)
  if (!body.includes(profile.name)) throw new Error(`${page.path}: rendered without the name`)
  if (body.includes('Loading…')) {
    const i = body.indexOf('Loading…')
    throw new Error(`${page.path}: still showing the route fallback\n${body.slice(i - 400, i + 600)}`)
  }

  const html = withHead(template, page).replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const out = join(DIST, page.file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log(`  prerendered ${page.path.padEnd(26)} → dist/${page.file}  (${body.length} chars)`)
}
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
