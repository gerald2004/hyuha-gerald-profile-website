import { profile } from '../content/profile.js'
import { useSeo } from '../hooks/useSeo.js'
import Hero from '../components/sections/Hero.jsx'
import Problem from '../components/sections/Problem.jsx'
import Services from '../components/sections/Services.jsx'
import Work from '../components/sections/Work.jsx'
import Process from '../components/sections/Process.jsx'
import About from '../components/sections/About.jsx'
import Faq from '../components/sections/Faq.jsx'
import Contact from '../components/sections/Contact.jsx'

export default function Home() {
  useSeo({
    // Kept under ~60 chars so Google shows it in full; both name orders up front.
    title: `${profile.name} (${profile.alternateName}) — Core Banking & Fintech Engineer`,
    description: profile.metaDescription,
    url: `${profile.siteUrl}/`,
  })

  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Work />
      <Process />
      <About />
      <Faq />
      <Contact />
    </>
  )
}
