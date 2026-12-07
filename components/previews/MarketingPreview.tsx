'use client'

import { ArrowUp, Check, Clock, MapPin, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Typing } from './bits'
import { Bar, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Point, type Tone } from './played'
import { SAUCE_COLORS, SauceMark } from './sauceBits'

/*
 * Marketing, played (2026-12-07, the owner: the demos "look cheap and poor quality"). The email builder
 * (frontend/src/pages/marketing) with Sauce's bar over the email, then the same email's numbers:
 *   1–3  the ask goes to Sauce, which writes the draft into the email (it waits there: "Sauce's draft",
 *        Discard · Use this draft)
 *   4    Use this draft
 *   5    Send to 1,086: the guests who said yes
 *   6    sent; the right side turns into the email's numbers (delivered, opened (about), clicked,
 *        unsubscribed) and the emails left drop from 3,000 to 1,914
 * Sauce never sends: the send is the person's own button. No "orders after": the app stopped
 * counting those on 2026-12-03. Same cast and numbers as the /email-marketing page: Juniper Coffee on
 * Premium (3,000 emails a month, company-wide), 1,086 subscribed guests, the holiday hours email.
 */

const BRAND = '#1F6F5C'
const ASK = 'Tell our regulars we close at 2 PM on Christmas Eve and take Christmas Day off.'
// Opens and clicks over the first hours, as the email's numbers draw them
const OPENS = [0, 96, 56, 30, 18, 11, 7, 5, 3, 2, 2, 1]
const CLICKS = [0, 19, 11, 6, 4, 2, 2, 1, 1, 0, 0, 0]
const line = (vals: number[], w = 200, h = 44, max = 100) =>
  vals.map((v, i) => `${i ? 'L' : 'M'}${((i / (vals.length - 1)) * w).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(' ')

const STEPS = 6
const DELAYS = [1600, 1400, 1300, 1100, 1300, 1400]

export default function MarketingPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2800 })

  const asked = step >= 1
  const writing = step === 2
  const drafted = step >= 3
  const used = step >= 4
  const sending = step === 5
  const sent = step >= 6
  const status: { tone: Tone; words: string } = sent ? { tone: 'ok', words: 'Sent' } : sending ? { tone: 'brand', words: 'Sending' } : { tone: 'neutral', words: 'Draft' }

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('ask-send'),
    2: nudge(at('ask-send'), 10, 40),
    3: at('use-draft', 0.6),
    4: at('send', 0.6),
    5: nudge(at('send', 0.6), 24, 34),
    6: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The email's header */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <span className="truncate text-[17px] font-semibold">Holiday hours</span>
        <StatusPill tone={status.tone}>{status.words}</StatusPill>
        <span className="ml-auto shrink-0 text-[12.5px] text-warm-500">
          <b key={sent ? 'after' : 'before'} className={cn('font-semibold tabular-nums text-warm-950', animate && sent && 'pv-fade-in')}>
            {sent ? '1,914' : '3,000'}
          </b>{' '}
          emails left
        </span>
      </div>

      <div className="grid @lg:grid-cols-[minmax(0,1fr)_224px]">
        {/* The email, with Sauce's bar over it */}
        <div className="min-w-0 bg-warm-100/60 px-4 pb-4 pt-3.5">
          <div className="flex min-h-[76px] items-center rounded-2xl px-3 py-2.5" style={{ background: SAUCE_COLORS.ground }}>
            <div className="flex w-full items-center gap-2.5">
              <SauceMark size={26} title={null} />
              <span className="min-w-0 flex-1 text-[13px] leading-snug text-[#5A2A1C]">
                {used ? (
                  <span className="font-medium">Write with Sauce</span>
                ) : drafted ? (
                  <span className="font-medium">Sauce’s draft</span>
                ) : writing ? (
                  <span className="inline-flex items-center font-medium">
                    Sauce is writing <Typing className="text-[#5A2A1C]" />
                  </span>
                ) : asked ? (
                  <span key="ask" className={cn('line-clamp-3', animate && 'pv-fade-in')}>
                    {ASK}
                    <span className="pv-caret" />
                  </span>
                ) : (
                  <span className="opacity-60">What is the email about?</span>
                )}
              </span>
              {drafted && !used && (
                <span className="flex shrink-0 gap-1.5">
                  <span className="inline-flex h-8 items-center rounded-full bg-white/70 px-3 text-[12.5px] font-medium text-[#5A2A1C]">Discard</span>
                  <span data-wb="use-draft" className="relative inline-flex h-8 items-center whitespace-nowrap rounded-full bg-warm-950 px-3.5 text-[12.5px] font-semibold text-white">
                    Use this draft
                    <Press on={animate && step === 3} />
                  </span>
                </span>
              )}
              {!drafted && (
                <span data-wb="ask-send" className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ background: SAUCE_COLORS.drop }}>
                  <ArrowUp className="h-4 w-4" strokeWidth={2.6} />
                  <Press on={animate && step === 1} />
                </span>
              )}
            </div>
          </div>

          {/* The email as the guests will read it */}
          <div className="mx-auto mt-3 max-w-[330px] rounded-2xl bg-white px-4 pb-3.5 pt-3.5 shadow-[0_10px_28px_-18px_rgba(45,38,30,0.45)]">
            <div className="flex items-center gap-2 text-[13px] font-semibold">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md" style={{ background: BRAND }}>
                <ProductTile art="hot_beverage" size={20} tint="transparent" />
              </span>
              Juniper Coffee
            </div>
            <div className="relative mt-2.5">
              {/* Nothing written yet */}
              <Layer on={!drafted && !writing}>
                <div className="flex h-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-warm-300 text-[13px] text-warm-500">
                  <Plus className="h-4 w-4" />
                  Add a block, or ask Sauce
                </div>
              </Layer>
              {/* Sauce writing */}
              <Layer on={writing}>
                <div className="space-y-2 pt-1">
                  {[78, 96, 88, 60].map((w, i) => (
                    <span key={i} className="block h-3.5 animate-pulse rounded-full bg-warm-100" style={{ width: `${w}%` }} />
                  ))}
                  <span className="block h-12 animate-pulse rounded-xl bg-warm-100" />
                </div>
              </Layer>
              {/* The draft, then the email (in the flow: it sets the email's height) */}
              <div className={cn('transition-opacity duration-300', drafted ? 'opacity-100' : 'opacity-0')}>
                <div className={cn('rounded-xl transition-shadow duration-300', drafted && !used && 'shadow-[0_0_0_2px_rgba(229,70,43,0.35)]')}>
                  <div className="text-[17px] font-semibold leading-tight tracking-tight">Holiday hours at Juniper</div>
                  <div className="mt-1.5 text-[13px] leading-relaxed text-warm-600">
                    Hi <span className="rounded bg-forest-50 px-1 font-semibold text-forest-700">First name</span>, we close early on Christmas Eve and take Christmas Day off. Come say hi before we do.
                  </div>
                  <div className="mt-2 rounded-xl bg-warm-50 px-3 py-2 text-[12.5px]">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-3.5 w-3.5" /> Main St
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-warm-600">
                      <Clock className="h-3.5 w-3.5" /> Dec 24 · 7 AM to 2 PM
                    </div>
                  </div>
                  <div className="mt-2.5 flex h-9 items-center justify-center rounded-full text-[13px] font-semibold text-white" style={{ background: BRAND }}>
                    See the holiday menu
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2.5 text-center text-[11px] leading-snug text-warm-400">
              Juniper Coffee · 214 Main St, Brooklyn · <span className="underline">Unsubscribe</span>
            </div>
          </div>
        </div>

        {/* Who gets it, then the email's numbers */}
        <div className="relative min-h-[282px] border-t border-warm-100 @lg:border-l @lg:border-t-0">
          <Layer on={!sent} className="px-4 py-3.5">
            <div className="text-[14px] font-semibold">Who gets it</div>
            {[
              ['Guests', '1,086', true],
              ['Wholesale customers', '87', false],
              ['Vendors', '14', false],
            ].map(([name, n, on]) => (
              <div key={name as string} className="mt-2 flex items-start gap-2.5 text-[13px] leading-tight">
                <span className={cn('inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border', on ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-300')}>
                  {on && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1 pt-px">{name}</span>
                <span className="tabular-nums text-warm-500">{n}</span>
              </div>
            ))}
            <div className="mt-3 rounded-xl bg-ok-50 px-3 py-2 text-[12.5px] font-medium text-ok-700">Uses 1,086 emails. You have 3,000.</div>
            <span
              data-wb="send"
              className={cn('relative mt-3 flex h-10 items-center justify-center rounded-full text-[13.5px] font-semibold transition-colors duration-300', used ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400')}
            >
              Send to 1,086
              <Press on={animate && step === 4} />
            </span>
          </Layer>

          <Layer on={sent} className="px-4 py-3.5">
            <div className="text-[14px] font-semibold">Tue, Dec 15</div>
            <div className="text-[12.5px] text-warm-500">Guests · 1,086 people</div>
            <div className="mt-2">
              <Figure value="1,071" label="Delivered" />
              <Figure value="48%" label="Opened (about)" bar={48} tone="bg-forest-500" />
              <Figure value="9.6%" label="Clicked" bar={19} tone="bg-ok-500" />
              <Figure value="3" label="Unsubscribed" />
            </div>
            <div className="mt-2.5 text-[12px] font-medium text-warm-500">First 48 hours</div>
            <svg viewBox="0 -2 200 48" className="mt-1 h-11 w-full" preserveAspectRatio="none" aria-hidden="true">
              <path d={line(OPENS)} fill="none" stroke="#3B82F6" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={100} strokeDasharray="100" style={{ strokeDashoffset: sent ? 0 : 100, transition: sent ? 'stroke-dashoffset 1.2s ease-out .2s' : 'none' }} />
              <path d={line(CLICKS)} fill="none" stroke="#10B981" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={100} strokeDasharray="100" style={{ strokeDashoffset: sent ? 0 : 100, transition: sent ? 'stroke-dashoffset 1.2s ease-out .35s' : 'none' }} />
            </svg>
          </Layer>
        </div>
      </div>

      {/* What the send led to */}
      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={sending} className="pr-[18px]">
            <span className="pv-live mr-2.5 inline-block h-2 w-2 rounded-full bg-ok-500 text-ok-500" />
            <span className="text-[14px] font-semibold">Sending to 1,086 people</span>
          </Bar>
          <Bar on={sent} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Sent to 1,086 people</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function Layer({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return <div className={cn('absolute inset-0 transition-opacity duration-300', on ? 'opacity-100' : 'pointer-events-none opacity-0', className)}>{children}</div>
}

function Figure({ value, label, bar, tone = 'bg-warm-950' }: { value: string; label: string; bar?: number; tone?: string }) {
  return (
    <div className="border-b border-warm-100 py-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] text-warm-600">{label}</span>
        <span className="text-[15px] font-semibold tabular-nums">{value}</span>
      </div>
      {bar !== undefined && (
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-warm-100">
          <span className={cn('block h-full rounded-full', tone)} style={{ width: `${bar}%` }} />
        </div>
      )}
    </div>
  )
}
