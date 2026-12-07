import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Phone, Window } from '@/components/previews/bits'
import type { TierKey } from '@/lib/catalog'
import PlanBadge from './PlanBadge'

/**
 * One feature, told in one row: copy on one side, the live demo in a window on the other.
 * Rows alternate sides with `flip`. Used by the products page and the feature pages.
 * `frame="none"` places the preview as it is, for a drawing that brings its own card.
 * `layout="wide"` puts the words above (title and lede left, the points right) and the preview under
 * them across the whole width, for a demo that needs the room (the products page's schedule).
 */
export default function FeatureRow({
  id,
  title,
  lede,
  bullets = [],
  preview,
  previewTitle,
  flip = false,
  href,
  hrefLabel = 'Learn more',
  plan,
  badge,
  frame = 'window',
  layout = 'row',
  className,
  children,
}: {
  id?: string
  title: ReactNode
  lede?: ReactNode
  bullets?: string[]
  preview: ReactNode
  previewTitle: string
  flip?: boolean
  href?: string
  hrefLabel?: string
  plan?: TierKey
  /** A short dark chip before the plan, e.g. "New". */
  badge?: string
  frame?: 'window' | 'phone' | 'none'
  layout?: 'row' | 'wide'
  className?: string
  children?: ReactNode
}) {
  const head = (
    <>
      {(badge || plan) && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {badge && <span className="rounded-full bg-warm-950 px-2.5 py-0.5 text-[12px] font-semibold text-white">{badge}</span>}
          {plan && <PlanBadge tier={plan} />}
        </div>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-warm-950 md:text-4xl">{title}</h2>
      {lede && <p className="mt-4 text-lg leading-relaxed text-warm-600">{lede}</p>}
    </>
  )
  const points = bullets.length > 0 && (
    <ul className="mt-6 space-y-2.5">
      {bullets.map((b) => (
        <li key={b} className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-600">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="text-[15px] text-warm-700">{b}</span>
        </li>
      ))}
    </ul>
  )
  const more = href && (
    <Link href={href} className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-forest-600 transition-colors hover:text-forest-700">
      {hrefLabel}
      <ArrowRight className="h-4 w-4" />
    </Link>
  )
  const shown = frame === 'phone' ? (
    <div className="flex justify-center">
      <Phone>{preview}</Phone>
    </div>
  ) : frame === 'none' ? (
    preview
  ) : (
    <Window title={previewTitle}>{preview}</Window>
  )

  if (layout === 'wide') {
    return (
      <section id={id} className={cn('scroll-mt-24 border-b border-warm-100', className)}>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div>{head}</div>
            <div className="lg:pb-1 lg:[&>ul]:mt-0">
              {points}
              {children}
              {more}
            </div>
          </div>
          <div className="mt-10 md:mt-12">{shown}</div>
        </div>
      </section>
    )
  }

  return (
    <section id={id} className={cn('scroll-mt-24 border-b border-warm-100', className)}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className={cn('grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16', flip && 'lg:grid-cols-[1.25fr_1fr]')}>
          <div className={cn(flip && 'lg:order-2')}>
            {head}
            {points}
            {children}
            {more}
          </div>
          <div className={cn(flip && 'lg:order-1')}>{shown}</div>
        </div>
      </div>
    </section>
  )
}
