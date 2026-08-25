import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/layout/Nav.jsx'
import Footer from './components/layout/Footer.jsx'
import MobileCta from './components/layout/MobileCta.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import Home from './pages/Home.jsx'

// Case studies are a secondary path — keep them out of the initial bundle.
const CaseStudy = lazy(() => import('./pages/CaseStudy.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const RouteFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
    <span className="font-mono text-sm text-ink-mute">Loading…</span>
  </div>
)

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-md bg-accent px-4 py-2 font-medium text-void focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>

      <ScrollToTop />
      <Nav />

      <main id="main">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <MobileCta />
    </>
  )
}
