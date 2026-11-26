import Image from 'next/image'
import { OWNER_FULL_NAME, OWNER_COMPANY } from '@/lib/site'
import { cn } from '@/lib/utils'

// Premium framed portrait: graded image (see public/images/prosper-ami.webp),
// hairline border, soft accent glow and a caption plate.
export function PortraitCard({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <figure className={cn('relative mx-auto w-full max-w-sm', className)}>
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[28px] bg-accent/10 opacity-60 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-1 shadow-2xl shadow-black/50 ring-1 ring-white/5">
        <div className="relative aspect-[5/6] w-full">
          <Image
            src="/images/prosper-ami.webp"
            alt={`Portrait of ${OWNER_FULL_NAME}`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 80vw, 384px"
            className="object-cover"
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/95 via-bg/60 to-transparent px-5 pb-5 pt-12">
          <p className="font-heading text-lg font-semibold text-text-primary">{OWNER_FULL_NAME}</p>
          <p className="text-[13px] text-text-secondary">Founder, {OWNER_COMPANY}</p>
        </figcaption>
      </div>
    </figure>
  )
}
