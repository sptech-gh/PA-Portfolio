import { ArrowUpRight } from 'lucide-react'
import { WHATSAPP_TOPICS, whatsappLink } from '@/lib/site'
import { WhatsappIcon } from '@/components/ui/BrandIcons'

// Server component: each option is a plain link that opens WhatsApp with a
// pre-written message. No form, no server action, nothing for bots to submit to.
export function WhatsAppTopics() {
  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-text-primary">
        What would you like to talk about?
      </h2>
      <p className="mt-2 text-[15px] text-text-secondary">
        Pick a topic and WhatsApp opens with a ready-to-send message.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {WHATSAPP_TOPICS.map((topic) => (
          <li key={topic.id}>
            <a
              href={whatsappLink(topic.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-start gap-3 rounded-lg border border-border bg-surface-1 p-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <WhatsappIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span className="flex-1">
                <span className="block text-[15px] font-medium text-text-primary">{topic.label}</span>
                <span className="mt-1 block text-[13px] text-text-muted">{topic.hint}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="h-4 w-4 shrink-0 text-text-muted transition-colors group-hover:text-accent"
              />
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
