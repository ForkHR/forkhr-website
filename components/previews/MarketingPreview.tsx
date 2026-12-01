'use client'

import { Check, Clock, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Pill } from './bits'
import { SauceMark } from './sauceBits'
import { useInView, useSequence } from './useSequence'

// Marketing in the app (docs/marketing-api.md, frontend/src/pages/marketing): the builder with Sauce's
// bar over the email, then the same email's numbers once it left. Sauce writes the draft from the ask
// (the Docs' own example) and the person presses Use this draft, then Send to 1,086; the right panel turns
// from "Who gets it" into the figures of one email's numbers (Delivered, Opened (about), Clicked, Orders
// after) and the emails left drop from 3,000 to 1,914. Same cast and numbers as the page's drawings:
// Juniper Coffee on Premium, 1,086 subscribed guests, the holiday hours email of Tue, Dec 15.
const BRAND = '#1F6F5C'

const ASK = 'Tell our regulars we close at 2 PM on Christmas Eve and take Christmas Day off.'

// Opens and clicks over the first hours, as the report's line
const OPENS = [0, 96, 56, 30, 18, 11, 7, 5, 3, 2, 2, 1]
const CLICKS = [0, 19, 11, 6, 4, 2, 2, 1, 1, 0, 0, 0]
const line = (vals: number[], w = 200, h = 44, max = 100) =>
  vals.map((v, i) => `${i ? 'L' : 'M'}${((i / (vals.length - 1)) * w).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(' ')

function Figure({ value, label, on, bar, tone = 'bg-warm-950' }: { value: string; label: string; on: boolean; bar?: number; tone?: string }) {
  return (
    <div data-on={on} className="pv-item min-w-0 rounded-lg border border-warm-100 px-2.5 py-2">
      <div className="truncate text-[15px] font-semibold tabular-nums tracking-tight">{value}</div>
      <div className="truncate text-[9.5px] text-warm-500">{label}</div>
      {bar !== undefined && (
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-warm-100">
          <span className={cn('pv-fill block h-full rounded-full', tone)} style={{ width: on ? `${bar}%` : '0%' }} />
        </div>
      )}
    </div>
  )
}

export default function MarketingPreview({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  // 1 the ask · 2–4 Sauce's draft lands block by block · 5 Use this draft · 6 Send · 7–9 the numbers come in
  const step = useSequence(9, { inView, ms: [700, 1100, 650, 650, 1100, 1100, 900, 800, 800], holdMs: 3600 })
  const asked = step >= 1
  const drafted = step >= 2 && step < 5
  const used = step >= 5
  const sent = step >= 6
  const left = sent ? '1,914' : '3,000'

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-warm-100 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-[13px] font-semibold">Holiday hours</span>
          <Pill tone={sent ? 'ok' : 'neutral'}>{sent ? 'Sent' : 'Draft'}</Pill>
        </div>
        <span className="shrink-0 text-[11px] text-warm-500">
          <b className="pv-swap font-semibold tabular-nums text-warm-950">{left}</b> emails left
        </span>
      </div>

      <div className="grid @lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* The email, with Sauce's bar over it */}
        <div className="min-w-0 bg-warm-100/70 px-3 pb-3 pt-2.5 @lg:px-4">
          <div className={cn('pv-swap flex items-center gap-2 rounded-xl px-2 py-1.5', 'bg-[#FFE4D6]')}>
            <SauceMark size={20} title={null} />
            <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-[#5A2A1C]">
              {used ? 'Write with Sauce' : drafted ? 'Sauce’s draft. It isn’t in your email until you use it.' : asked ? ASK : 'What is the email about?'}
            </span>
            {drafted && (
              <span className={cn('pv-swap shrink-0 rounded-full bg-warm-950 px-2 py-0.5 text-[9.5px] font-semibold text-white', step === 4 && 'ring-2 ring-[#E5462B]/40 ring-offset-1 ring-offset-[#FFE4D6]')}>
                Use this draft
              </span>
            )}
          </div>

          <div className="mx-auto mt-2.5 max-w-[300px] rounded-xl bg-white px-3.5 pb-3.5 pt-3 shadow-[0_8px_24px_-16px_rgba(45,38,30,0.35)]">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold">
              <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-[5px] text-[9px] font-bold text-white" style={{ background: BRAND }}>
                J
              </span>
              Juniper Coffee
            </div>
            <div data-on={step >= 2} className="pv-item mt-2 text-[14px] font-semibold leading-tight tracking-tight">
              Holiday hours at Juniper
            </div>
            <div data-on={step >= 3} className="pv-item mt-1 text-[10.5px] leading-relaxed text-warm-600">
              Hi <span className="rounded bg-forest-50 px-1 font-semibold text-forest-700">First name</span>, we close early on Christmas Eve and take Christmas Day off. Come say hi before we do.
            </div>
            <div data-on={step >= 3} className="pv-item mt-2 rounded-lg border border-warm-100 bg-warm-50 px-2.5 py-1.5 text-[10px]">
              <div className="flex items-center gap-1 font-semibold">
                <MapPin className="h-2.5 w-2.5" /> Main St
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-warm-600">
                <Clock className="h-2.5 w-2.5" /> Dec 24 · 7 AM to 2 PM
              </div>
            </div>
            <div data-on={step >= 4} className="pv-item mt-2 flex h-6 items-center justify-center rounded-full text-[10.5px] font-semibold text-white" style={{ background: BRAND }}>
              See the holiday menu
            </div>
            <div className="mt-2 text-center text-[8px] leading-snug text-warm-400">
              Juniper Coffee · 214 Main St, Brooklyn, NY
              <span className="block underline">Unsubscribe</span>
            </div>
          </div>
        </div>

        {/* Who gets it, then the email's numbers */}
        <div className="relative min-h-[250px] border-t border-warm-100 @lg:border-l @lg:border-t-0">
          <div data-on={!sent} className="pv-item absolute inset-0 px-4 py-3">
            <div className="text-[11.5px] font-semibold">Who gets it</div>
            {[
              ['Guests', '1,086', true],
              ['Wholesale customers', '87', false],
              ['Vendors', '14', false],
            ].map(([name, n, on]) => (
              <div key={name as string} className="mt-1.5 flex items-center gap-2 text-[10.5px]">
                <span className={cn('inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border', on ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200')}>
                  {on && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <span className="flex-1 font-medium">{name}</span>
                <span className="tabular-nums text-warm-500">{n}</span>
              </div>
            ))}
            <div className="mt-2.5 rounded-lg bg-ok-50 px-2.5 py-1.5 text-[10px] font-semibold text-ok-700">Uses 1,086 emails. You have 3,000.</div>
            <div
              className={cn(
                'pv-swap mt-2.5 flex h-7 items-center justify-center rounded-full text-[11px] font-semibold',
                used ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400',
                step === 5 && 'ring-2 ring-warm-950/25 ring-offset-1',
              )}
            >
              Send to 1,086
            </div>
          </div>

          <div data-on={sent} className="pv-item absolute inset-0 px-4 py-3">
            <div className="truncate text-[10px] text-warm-500">Tue, Dec 15 · Guests · 1,086 people</div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <Figure value="1,071" label="Delivered" on={step >= 7} />
              <Figure value="48%" label="Opened (about)" on={step >= 8} bar={48} tone="bg-forest-500" />
              <Figure value="9.6%" label="Clicked" on={step >= 8} bar={19} tone="bg-ok-500" />
              <Figure value="12 · $114" label="Orders after" on={step >= 9} />
            </div>
            <div data-on={step >= 8} className="pv-item mt-2">
              <div className="text-[9.5px] font-semibold text-warm-600">First 48 hours</div>
              <svg viewBox="0 -2 200 48" className="mt-1 h-10 w-full" preserveAspectRatio="none" aria-hidden="true">
                <path d={line(OPENS)} pathLength={100} data-on={step >= 8} className="pv-path" fill="none" stroke="#2563EB" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path d={line(CLICKS)} pathLength={100} data-on={step >= 8} className="pv-path" fill="none" stroke="#10B981" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* The moment it leaves */}
      <div
        data-on={step === 6}
        className="pv-pop pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-2xl bg-warm-950 px-3 py-2 text-white shadow-lg"
      >
        <span className="pv-live inline-block h-1.5 w-1.5 rounded-full bg-ok-500 text-ok-500" />
        <span className="text-[10.5px] font-semibold">Sending to 1,086 people</span>
      </div>
    </div>
  )
}
