import { faqs } from '../../content/profile.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Accordion from '../ui/Accordion.jsx'
import { whatsappLink } from '../../lib/links.js'

export default function Faq() {
  return (
    <Section id="faq" size="narrow">
      <SectionHeader
        eyebrow="Questions"
        title="The things people ask before they get in touch."
        lead="If yours is not here, ask it directly — I answer questions before there is any commitment, and I do not follow up with sales messages."
      />

      <Reveal delay={0.08} className="mt-12">
        <Accordion items={faqs} />
      </Reveal>

      <Reveal delay={0.12} className="mt-8">
        <p className="text-sm text-ink-mute">
          Something else on your mind?{' '}
          <a
            href={whatsappLink('Hello Gerald, I have a question about your services.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Ask on WhatsApp
          </a>{' '}
          — no obligation.
        </p>
      </Reveal>
    </Section>
  )
}
