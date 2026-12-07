'use client'

import { Camera, Check, Landmark, MapPin, Navigation, PenLine, Receipt, Send } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { money } from './bits'
import { Bar, Face, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Point, type Tone } from './played'

/*
 * A service call from the provider's side, played (2026-12-07, the owner: the demos "look cheap and
 * poor quality"). #SR-1042, Corner Café's walk-in cooler (Corner Café is not on Fork):
 *   1–3  Marco works the visit from the technician's phone: On my way (Corner Café is told), Arrived,
 *        then Finish visit with the hours, the part, two photos and Dana's signature
 *   4    the call reads Completed and the hours and the part land on the charges: $328.00
 *   5    Send invoice: emailed with a pay link and the work report
 *   6    paid by card from the link
 * Same times and figures as the /service-providers story: booked Thu 8–10 AM with Marco, on the way
 * 8:12, arrived 8:31, finished 10:02 signed by Dana, $95 call-out + 1 h 30 min × $110 + a $68
 * evaporator fan motor, paid Fri 9:40 AM.
 */

const CALL_OUT = 95
const LABOR = { hours: 1.5, rate: 110 }
const PART = { name: 'Evaporator fan motor', price: 68 }
const TOTAL = CALL_OUT + LABOR.hours * LABOR.rate + PART.price

const STATUS: { tone: Tone; words: string }[] = [
  { tone: 'brand', words: 'Scheduled' },
  { tone: 'brand', words: 'Scheduled' },
  { tone: 'brand', words: 'On the way' },
  { tone: 'warn', words: 'On site' },
  { tone: 'ok', words: 'Completed' },
  { tone: 'warn', words: 'Invoiced' },
  { tone: 'ok', words: 'Paid' },
]

const STEPS = 6
const DELAYS = [1500, 1200, 1300, 1700, 1300, 1400]

export default function ServiceCallPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const status = STATUS[step]
  const phoneOn = step >= 1 && step <= 3
  const finished = step >= 4
  const invoiced = step >= 5
  const paid = step >= 6

  const activity: { on: boolean; icon: ReactNode; title: string; when: string; ok?: boolean }[] = [
    { on: true, icon: <Face who="marco" size={22} />, title: 'Booked with Marco', when: 'Thu 8–10 AM' },
    { on: step >= 2, icon: <Navigation className="h-3.5 w-3.5" />, title: 'On the way', when: '8:12 AM · Corner Café told' },
    { on: step >= 3, icon: <MapPin className="h-3.5 w-3.5" />, title: 'Arrived', when: '8:31 AM' },
    { on: finished, icon: <Check className="h-3.5 w-3.5" strokeWidth={2.6} />, title: 'Finished · signed by Dana', when: '10:02 AM · 2 photos', ok: true },
    { on: invoiced, icon: <Receipt className="h-3.5 w-3.5" />, title: 'Invoice emailed', when: 'Pay link and work report' },
    { on: paid, icon: <Landmark className="h-3.5 w-3.5" />, title: 'Paid by card', when: 'Fri 9:40 AM', ok: true },
  ]

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: null,
    4: at('send-invoice', 0.6),
    5: nudge(at('send-invoice', 0.6), 34, 30),
    6: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The call's header */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <ProductTile art="ice" size={38} tint="#E6F0FA" className="rounded-xl" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-semibold">Walk-in cooler not holding temp</div>
          <div className="truncate text-[12.5px] text-warm-500">#SR-1042 · Corner Café · not on Fork</div>
        </div>
        <StatusPill tone={status.tone}>{status.words}</StatusPill>
      </div>

      <div className="grid @lg:grid-cols-[minmax(0,1fr)_212px]">
        <div className="min-w-0 px-5 pb-[68px] pt-3.5">
          {/* The visit */}
          <div className="flex items-center gap-3 rounded-2xl border border-warm-100 px-3 py-2.5">
            <Face who="marco" size={36} />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-semibold">Thu, 8–10 AM · Marco Ruiz</div>
              <div className="truncate text-[12.5px] text-warm-500">{finished ? 'On site 8:31 – 10:02 AM' : step >= 3 ? 'On site since 8:31 AM' : step >= 2 ? 'On the way, 8:12 AM' : 'Visit booked'}</div>
            </div>
          </div>

          {/* The charges: the call-out from the start, the hours and the part from the visit */}
          <div className="mt-3.5 flex items-center justify-between text-[12.5px] text-warm-500">
            <span>Charges</span>
            <span>Amount</span>
          </div>
          <ChargeRow label="Service call" sub="per visit" amount={CALL_OUT} />
          <ChargeRow label="Labor" sub={finished ? '1 h 30 min × $110.00' : 'from the visit'} amount={finished ? LABOR.hours * LABOR.rate : null} />
          <ChargeRow label={finished ? PART.name : 'Parts'} sub={finished ? 'part' : 'from the visit'} amount={finished ? PART.price : null} art={finished} />
          <div className="flex items-center justify-between pt-2.5">
            <span className="text-[14px] font-semibold">Total</span>
            <span key={finished ? 'all' : 'call'} className={cn('text-[16px] font-semibold tabular-nums', animate && finished && 'pv-fade-in')}>
              {money(finished ? TOTAL : CALL_OUT)}
            </span>
          </div>

          {/* The work report: photos and the signature, from the visit */}
          <div className="mt-3 flex items-center gap-2">
            <Photo label="Before" on={finished} />
            <Photo label="After" fixed on={finished} />
            <span className={cn('flex h-[52px] min-w-0 flex-1 flex-col justify-center rounded-xl border px-2.5 transition-colors duration-300', finished ? 'border-warm-200' : 'border-dashed border-warm-300')}>
              <Scribble on={finished} />
              <span className="flex items-center gap-1 truncate text-[11.5px] text-warm-500">
                <PenLine className="h-3 w-3" /> {finished ? 'Dana Lee' : 'Signature'}
              </span>
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              data-wb="send-invoice"
              className={cn(
                'relative inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[13px] font-semibold transition-colors duration-300',
                finished && !invoiced ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400',
              )}
            >
              <Send className="h-3.5 w-3.5" /> {invoiced ? 'Invoice sent' : 'Send invoice'}
              <Press on={animate && step === 4} />
            </span>
            <span className="truncate text-[12.5px] text-warm-500">{paid ? 'Paid Fri 9:40 AM' : invoiced ? 'Emailed with a pay link' : finished ? 'Ready to bill' : 'Bill from the visit'}</span>
          </div>
        </div>

        {/* What happened, in order */}
        <div className="relative border-t border-warm-100 bg-[#FCFBFA] px-4 py-3.5 @lg:border-l @lg:border-t-0">
          <div className="text-[14px] font-semibold">Activity</div>
          <ol className="mt-2.5 space-y-2.5">
            {activity.map((e) => (
              <li key={e.title} className={cn('flex items-start gap-2.5 transition-opacity duration-500', e.on ? 'opacity-100' : 'opacity-0')}>
                <span
                  className={cn(
                    'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full',
                    e.ok ? 'bg-ok-100 text-ok-700' : 'bg-white text-warm-500 ring-1 ring-warm-200',
                  )}
                >
                  {e.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold leading-snug">{e.title}</span>
                  <span className="block truncate text-[12px] text-warm-500">{e.when}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Marco's phone: the technician's app works the visit */}
      <div
        className={cn(
          'pointer-events-none absolute right-3 top-[68px] z-20 w-[196px] rounded-[28px] bg-warm-950 p-[6px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && phoneOn ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-[22px] bg-white px-3.5 pb-3.5 pt-3">
          <div className="flex items-center justify-between text-[11.5px] text-warm-500">
            <span>Marco’s phone</span>
            <span className="tabular-nums">{step >= 3 ? '10:01 AM' : step >= 2 ? '8:31 AM' : '8:12 AM'}</span>
          </div>
          <div className="mt-2 text-[15px] font-semibold leading-tight">Corner Café</div>
          <div className="text-[12px] text-warm-500">Walk-in cooler · 8–10 AM</div>
          <div className="relative mt-3 h-[150px]">
            <Screen on={step === 1}>
              <div className="rounded-xl bg-warm-50 px-3 py-2 text-[12px] leading-snug text-warm-600">“Cooler at 46 °F since this morning.” · Dana</div>
              <PhoneButton press={animate && step === 1}>
                <Navigation className="mr-1.5 h-3.5 w-3.5" /> On my way
              </PhoneButton>
            </Screen>
            <Screen on={step === 2}>
              <div className="rounded-xl bg-forest-50 px-3 py-2 text-[12px] leading-snug text-forest-700">Corner Café was told you’re on the way.</div>
              <PhoneButton press={animate && step === 2}>
                <MapPin className="mr-1.5 h-3.5 w-3.5" /> Arrived
              </PhoneButton>
            </Screen>
            <Screen on={step === 3}>
              <div className="space-y-1 text-[12px]">
                <div className="flex justify-between">
                  <span className="text-warm-500">Hours</span>
                  <span className="font-semibold">1 h 30 min</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-warm-500">Part</span>
                  <span className="truncate font-semibold">Fan motor</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-warm-500">Photos · signed</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-ok-700">
                    <Camera className="h-3.5 w-3.5" /> 2 · <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                </div>
              </div>
              <PhoneButton press={animate && step === 3} tone="ok">
                <Check className="mr-1 h-4 w-4" strokeWidth={2.6} /> Finish visit
              </PhoneButton>
            </Screen>
          </div>
        </div>
      </div>

      {/* What it led to */}
      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={step === 5}>
            <Receipt className="mr-2 h-4 w-4" />
            <span className="pr-3 text-[14px] font-semibold">Invoice emailed · pay link and work report</span>
          </Bar>
          <Bar on={paid} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Paid by card · {money(TOTAL)}</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function ChargeRow({ label, sub, amount, art = false }: { label: string; sub: string; amount: number | null; art?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-warm-100 py-2">
      <span className="flex min-w-0 items-center gap-2 text-[14px]">
        {art && <ProductTile art="gear" size={24} tint="#F2F0ED" className="rounded-md" />}
        <span className="truncate">
          {label} <span className="text-[12.5px] text-warm-500">· {sub}</span>
        </span>
      </span>
      <span key={amount == null ? 'none' : 'set'} className={cn('shrink-0 text-[14px] font-medium tabular-nums', amount == null ? 'text-warm-300' : 'pv-fade-in')}>{amount == null ? '—' : money(amount)}</span>
    </div>
  )
}

function Screen({ on, children }: { on: boolean; children: ReactNode }) {
  return <div className={cn('absolute inset-0 flex flex-col justify-between transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0')}>{children}</div>
}

function PhoneButton({ children, press, tone = 'ink' }: { children: ReactNode; press: boolean; tone?: 'ink' | 'ok' }) {
  return (
    <span className={cn('relative flex h-10 items-center justify-center rounded-full text-[13.5px] font-semibold text-white', tone === 'ok' ? 'bg-ok-600' : 'bg-warm-950')}>
      {children}
      <Press on={press} />
    </span>
  )
}

/** A photo from the visit: the cooler's fan, before and after. */
function Photo({ label, fixed = false, on }: { label: string; fixed?: boolean; on: boolean }) {
  if (!on)
    return (
      <span className="flex h-[52px] w-[62px] shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-warm-300 text-[11px] text-warm-400">
        <Camera className="h-3.5 w-3.5" />
        {label}
      </span>
    )
  return (
    <span className="pv-fade-in relative flex h-[52px] w-[62px] shrink-0 items-end overflow-hidden rounded-xl bg-linear-to-br from-[#B9C7D3] to-[#7F93A6]">
      <span className="absolute left-1/2 top-[18%] h-6 w-6 -translate-x-1/2 rounded-full border-[3px] border-white/70">
        <span className={cn('absolute inset-[3px] rounded-full', fixed ? 'bg-ok-500/80' : 'bg-warn-500/80')} />
      </span>
      <span className="relative w-full bg-black/35 px-1.5 py-0.5 text-[10.5px] font-semibold text-white">{label}</span>
    </span>
  )
}

/** Dana's signature, written as it plays. */
function Scribble({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 120 28" className="h-[22px] w-full" aria-hidden="true">
      <path
        d="M4 20 C 10 4, 16 4, 18 16 S 26 26, 32 12 S 42 4, 44 18 S 54 24, 60 10 S 74 6, 76 18 S 88 22, 96 8 L 112 8"
        fill="none"
        stroke="#1B1A19"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        style={{ strokeDashoffset: on ? 0 : 100, transition: on ? 'stroke-dashoffset 1s ease-out .4s' : 'none' }}
      />
    </svg>
  )
}
