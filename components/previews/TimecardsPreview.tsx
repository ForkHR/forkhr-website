'use client'

import { Check, Delete, MapPin, Smartphone, Tablet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Person, type Point, type Tone } from './played'

/*
 * Today's timecards at Main St, played (2026-12-07, the owner: the demos "look cheap and poor
 * quality"; the first one redone after the products page's schedule, and the pattern for the rest).
 *   1–2  Jordan types a PIN on the tablet by the register and is clocked in at 2:58 PM
 *   3    the tablet steps away and Jordan's row says On the clock, punched at the kiosk
 *   4–5  the manager ticks Maya's and Luis's finished cards, and the bar counts them
 *   6–7  Approve: both read Approved, and the bar says so (the app's toast: "Approved 2 timecards")
 * The words are the app's: Pending, then Approved; On the clock. A timecard carries no on-time
 * verdict (lateness is the On-time arrival report), so nothing here says late.
 */

type Via = 'kiosk' | 'phone' | 'gps'
const VIA = {
  kiosk: { Icon: Tablet, words: 'Tablet' },
  phone: { Icon: Smartphone, words: 'Phone' },
  gps: { Icon: MapPin, words: 'On site' },
}

type Card = { id: string; who: Person; name: string; job: string; scheduled: string; clocked?: string; via?: Via; hours: string; status: 'pending' | 'on' | 'later' }
const CARDS: Card[] = [
  { id: 'maya', who: 'maya', name: 'Maya Chen', job: 'Shift lead', scheduled: '6:30 AM – 2:30 PM', clocked: '6:28 AM – 2:34 PM', via: 'kiosk', hours: '7h 36m', status: 'pending' },
  { id: 'luis', who: 'luis', name: 'Luis Romero', job: 'Barista', scheduled: '7 AM – 3 PM', clocked: '7:02 AM – 3:00 PM', via: 'phone', hours: '7h 28m', status: 'pending' },
  { id: 'priya', who: 'priya', name: 'Priya Nair', job: 'Barista', scheduled: '11 AM – 7 PM', clocked: '10:57 AM – now', via: 'gps', hours: '3h 41m', status: 'on' },
  { id: 'jordan', who: 'jordan', name: 'Jordan Lee', job: 'New barista', scheduled: '3 PM – 10 PM', hours: '—', status: 'later' },
]

const STEPS = 7
// Delay before each step (step 1 waits startDelay)
const DELAYS = [1500, 900, 1200, 900, 1000, 1100, 1300]

export default function TimecardsPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2200 })

  const kioskOn = step === 1 || step === 2
  const jordanIn = step >= 3
  const picked = (id: string) => (id === 'maya' && step >= 4 && step <= 6) || (id === 'luis' && step >= 5 && step <= 6)
  const approved = step >= 7
  const onClock = jordanIn ? 2 : 1

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: at('tick-maya'),
    4: at('tick-maya'),
    5: at('tick-luis'),
    6: at('approve'),
    7: nudge(at('approve'), 30, 40),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The app's header for the page */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <span className="text-[17px] font-semibold">Timecards</span>
        <span className="text-[13px] text-warm-500">Main St · Fri, Dec 11</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-warm-600">
          <span className="pv-live inline-block h-2 w-2 rounded-full bg-ok-500 text-ok-500" />
          {onClock} on the clock
        </span>
      </div>

      {/* The column heads */}
      <div className="grid grid-cols-[28px_minmax(0,1fr)_112px] items-center gap-x-3 border-b border-warm-100 px-5 py-2 text-[12px] text-warm-500 @md:grid-cols-[28px_minmax(0,1fr)_84px_112px]">
        <span />
        <span>Person</span>
        <span className="hidden @md:block">Hours</span>
        <span className="justify-self-end">Status</span>
      </div>

      <div key={step === 0 ? 'fresh' : 'day'} className={cn(animate && step === 0 && 'pv-fade-in')}>
        {CARDS.map((c) => {
          const inNow = c.id === 'jordan' && jordanIn
          const status: { tone: Tone; words: string } =
            c.status === 'pending'
              ? approved
                ? { tone: 'ok', words: 'Approved' }
                : { tone: 'warn', words: 'Pending' }
              : c.status === 'on' || inNow
                ? { tone: 'brand', words: 'On the clock' }
                : { tone: 'neutral', words: 'Starts 3 PM' }
          const via = inNow ? 'kiosk' : c.via
          const V = via ? VIA[via] : null
          const isPicked = picked(c.id)
          return (
            <div
              key={c.id}
              className={cn(
                'grid grid-cols-[28px_minmax(0,1fr)_112px] items-center gap-x-3 border-b border-warm-100 px-5 py-3 transition-colors duration-300 last:border-b-0 @md:grid-cols-[28px_minmax(0,1fr)_84px_112px]',
                isPicked && 'bg-forest-50/60',
                inNow && step === 3 && 'bg-ok-50/70',
              )}
            >
              {/* The tick, for a card that can be approved */}
              <span
                data-wb={`tick-${c.id}`}
                className={cn(
                  'relative inline-flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-colors duration-200',
                  c.status !== 'pending' || approved ? 'border-transparent' : isPicked ? 'border-forest-600 bg-forest-600' : 'border-warm-300 bg-white',
                )}
              >
                {isPicked && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                <Press on={animate && ((c.id === 'maya' && step === 4) || (c.id === 'luis' && step === 5))} delay={0} />
              </span>

              <span className="flex min-w-0 items-center gap-3">
                <Face who={c.who} size={34} />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold">{c.name}</span>
                  <span className="flex items-center gap-1.5 truncate text-[12.5px] text-warm-500">
                    {inNow ? (
                      <span key="in" className="pv-fade-in">In 2:58 PM</span>
                    ) : c.clocked ? (
                      c.clocked
                    ) : (
                      <span>Scheduled {c.scheduled}</span>
                    )}
                    {V && (
                      <span className="inline-flex items-center gap-1 text-warm-400">
                        · <V.Icon className="h-3.5 w-3.5" /> {V.words}
                      </span>
                    )}
                  </span>
                </span>
              </span>

              <span className="hidden text-[13.5px] font-semibold tabular-nums @md:block">{inNow ? '0h 02m' : c.hours}</span>

              <StatusPill tone={status.tone} className="justify-self-end">
                {status.tone === 'brand' && <span className="pv-live mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-forest-500 text-forest-500" />}
                {status.words}
              </StatusPill>
            </div>
          )
        })}
      </div>

      {/* The day so far */}
      <div className="grid grid-cols-3 border-t border-warm-100 bg-[#FCFBFA]">
        {[
          { l: 'Hours today', v: '18h 45m' },
          { l: 'Labor cost', v: '$318.40' },
          { l: 'Overtime', v: '0h' },
        ].map((s, i) => (
          <div key={s.l} className={cn('px-5 py-3', i > 0 && 'border-l border-warm-100')}>
            <div className="text-[12px] text-warm-500">{s.l}</div>
            <div className="text-[15px] font-semibold tabular-nums">{s.v}</div>
          </div>
        ))}
      </div>

      {/* The tablet by the register: Jordan's PIN, then the clock-in */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-4 right-4 z-20 w-[204px] rounded-[22px] bg-warm-950 p-[7px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && kioskOn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <div className="relative overflow-hidden rounded-[16px] bg-white px-3.5 pb-3.5 pt-3">
          <div className="flex items-center justify-between text-[11.5px] text-warm-500">
            <span>Main St · tablet</span>
            <span className="tabular-nums">2:58 PM</span>
          </div>
          <div className={cn('transition-opacity duration-300', step === 2 ? 'opacity-0' : 'opacity-100')}>
            <div className="mt-2 text-center text-[14px] font-semibold">Enter your PIN</div>
            <div className="mt-2 flex justify-center gap-2.5">
              {[0, 1, 2, 3].map((d) => (
                <span
                  key={d}
                  className={cn('h-2.5 w-2.5 rounded-full border transition-colors duration-150', kioskOn ? 'border-warm-950 bg-warm-950' : 'border-warm-300 bg-transparent')}
                  style={{ transitionDelay: kioskOn ? `${450 + d * 160}ms` : '0ms' }}
                />
              ))}
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k, i) => (
                <span key={i} className={cn('relative inline-flex h-7 items-center justify-center rounded-lg text-[13px] font-semibold', k ? 'bg-warm-100' : '')}>
                  {k === 'del' ? <Delete className="h-3.5 w-3.5 text-warm-500" /> : k}
                  {/* Jordan's taps, one a key */}
                  {animate && step === 1 && ['2', '7', '0', '4'].includes(k) && (
                    <span className="pv-tap" style={{ animationDelay: `${450 + ['2', '7', '0', '4'].indexOf(k) * 160}ms` }} />
                  )}
                </span>
              ))}
            </div>
          </div>
          {/* Clocked in */}
          <div className={cn('absolute inset-x-3.5 bottom-3.5 top-9 flex flex-col items-center justify-center text-center transition-opacity duration-300', step === 2 ? 'opacity-100' : 'opacity-0')}>
            <span className="relative">
              <Face who="jordan" size={52} />
              <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ok-600 ring-2 ring-white">
                <Check className="h-3 w-3 text-white" strokeWidth={3} />
              </span>
            </span>
            <span className="mt-2 text-[14px] font-semibold">Hi Jordan</span>
            <span className="text-[12.5px] text-warm-500">Clocked in at 2:58 PM</span>
          </div>
        </div>
      </div>

      {/* The bar at the foot */}
      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={step >= 4 && step <= 6}>
            <span className="mr-2.5 text-[14px] font-semibold">{step >= 5 ? '2 timecards' : '1 timecard'} selected</span>
            <span data-wb="approve" className="relative inline-flex h-[34px] items-center rounded-full bg-white px-3.5 text-[13.5px] font-semibold text-warm-950">
              Approve
              <Press on={step === 6} />
            </span>
          </Bar>
          <Bar on={approved} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Approved 2 timecards</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} grabbing={false} />
    </div>
  )
}
