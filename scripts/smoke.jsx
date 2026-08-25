/**
 * Render-smoke test. Server-renders every route and asserts key copy is present.
 * A successful `vite build` only proves the code parses — this proves it runs.
 *
 *   npx vite build --ssr scripts/smoke.jsx --outDir .smoke && node .smoke/smoke.js
 */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Routes, Route } from 'react-router-dom'
import App from '../src/App.jsx'
import CaseStudy from '../src/pages/CaseStudy.jsx'
import { projects, projectLabel, NAME_WORK } from '../src/content/projects.js'

const routes = ['/', '/work/irembo-banking', '/work/agritungo-dairy', '/nope']

let failed = false

for (const route of routes) {
  try {
    const html = renderToString(
      <StaticRouter location={route}>
        <App />
      </StaticRouter>,
    )
    console.log(`  ok   ${route.padEnd(26)} ${html.length} chars`)
  } catch (err) {
    failed = true
    console.error(`  FAIL ${route}\n       ${err.message}`)
  }
}

// App's case-study route is lazy, so SSR above only rendered the Suspense
// fallback for it. Render the page component directly to actually exercise it.
for (const slug of ['irembo-banking', 'agritungo-dairy']) {
  try {
    const html = renderToString(
      <StaticRouter location={`/work/${slug}`}>
        <Routes>
          <Route path="/work/:slug" element={<CaseStudy />} />
        </Routes>
      </StaticRouter>,
    )
    const p = projects.find((x) => x.slug === slug)
    for (const needle of [projectLabel(p), 'My role']) {
      if (!html.includes(needle)) throw new Error(`rendered but missing "${needle}"`)
    }
    console.log(`  ok   case study: ${slug.padEnd(18)} ${html.length} chars`)
  } catch (err) {
    failed = true
    console.error(`  FAIL case study: ${slug}\n       ${err.message}`)
  }
}

// The home page is the one that must contain the pitch.
const home = renderToString(
  <StaticRouter location="/">
    <App />
  </StaticRouter>,
)

const expected = [
  'I build the banking systems',
  'Hyuha Gerald',
  'Mbarara',
  'Core banking &amp; SACCO systems',
  'Website design &amp; build',
  ...projects.map(projectLabel),
  'Book a free 30-min call',
  'hyuhagerald9@gmail.com',
  'wa.me',
  // The work must read as personal capability, not an employer product page.
  'My role',
  'core banking platform for SACCOs',
  'Platform scale',
]

for (const needle of expected) {
  if (!home.includes(needle)) {
    failed = true
    console.error(`  FAIL home page missing: "${needle}"`)
  }
}

if (home.includes('horizontal')) console.log('')

console.log(failed ? '\nSMOKE FAILED' : '\nSMOKE PASSED')
process.exit(failed ? 1 : 0)
