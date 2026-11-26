import type { Metadata } from 'next'
import { Mail, MessageCircle } from 'lucide-react'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { WhatsAppTopics } from '@/components/contact/WhatsAppTopics'
import { buildMetadata } from '@/lib/seo'
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, socialLinks, whatsappLink } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description:
    'Start a conversation about a software project, technology problem or product idea — on WhatsApp or by email.',
})

const linkClasses =
  'rounded-sm text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

export default function ContactPage() {
  return (
    <PageWrapper
      title="Let's work on something real."
      lead="Whether you have a project in mind, a technology problem to solve, or simply want to explore possibilities — reach out."
    >
      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
        <div className="order-2 lg:order-1">
          <WhatsAppTopics />
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="font-heading text-lg font-semibold text-text-primary">Direct channels</h2>

          <ul className="mt-5 space-y-4 text-[15px] text-text-secondary">
            <li className="flex items-start gap-3">
              <MessageCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                WhatsApp{' '}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClasses}>
                  {CONTACT_EMAIL}
                </a>
              </span>
            </li>
          </ul>

          <p className="mt-6 text-[15px] text-text-secondary">
            Or connect on{' '}
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              LinkedIn
            </a>{' '}
            or{' '}
            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </PageWrapper>
  )
}
