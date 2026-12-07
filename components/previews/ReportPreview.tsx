'use client'

import { CalendarDays, ChevronLeft, ChevronRight, DollarSign, Percent, TrendingUp, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Pointer, Press, usePlayed, type Point } from './played'

/*
 * Sales vs. labor at Main St, played (2026-12-07: the demos "look cheap and poor quality"; redone on
 * the kit of played.tsx, after TimecardsPreview). The app's report page: the period picker with its
 * two arrows inside the one outlined button, the figures as tiles, a chart card, and the Forecast
 * panel on the right rail (Labor cost reports, 2026-12-06), which looks ahead from today whatever
 * period the report shows.
 *   1–2  the pointer rests on Sunday: 34% labor, read off its tooltip
 *   3–4  Forecast opens: the next 7 days from the schedule as it stands, sales as a range from the same
 *        weekday over the last 6 weeks, and the day that runs heavy
 *   5–6  the panel is put away
 *   7–8  ‹ shows the week before (Thanksgiving week, Thursday heavy); 9–10 › comes back to the start,
 *        which is step 0, so the loop never jumps
 * Sales come from Square (the POS sync). Words from the app's forecastModel.js. Reduced motion: step 0.
 */

type Day = { d: string; sales: number; labor: number }
const WEEKS: { title: string; days: Day[] }[] = [
  {
    title: 'Nov 30 – Dec 6',
    days: [
      { d: 'Mon', sales: 2140, labor: 610 },
      { d: 'Tue', sales: 1980, labor: 590 },
      { d: 'Wed', sales: 2460, labor: 640 },
      { d: 'Thu', sales: 2610, labor: 680 },
      { d: 'Fri', sales: 3870, labor: 820 },
      { d: 'Sat', sales: 4320, labor: 910 },
      { d: 'Sun', sales: 3150, labor: 1080 },
    ],
  },
  {
    title: 'Nov 23 – 29',
    days: [
      { d: 'Mon', sales: 2050, labor: 600 },
      { d: 'Tue', sales: 2210, labor: 620 },
      { d: 'Wed', sales: 2890, labor: 700 },
      { d: 'Thu', sales: 940, labor: 420 },
      { d: 'Fri', sales: 3420, labor: 860 },
      { d: 'Sat', sales: 3980, labor: 900 },
      { d: 'Sun', sales: 2760, labor: 790 },
    ],
  },
]
const MAX = 4500
const money = (n: number) => `$${n.toLocaleString('en-US')}`

// The Forecast panel's next 7 days (labor on the schedule, its % of the sales forecast)
const AHEAD = [
  { d: 'Sat', labor: 980, pct: 32, heavy: true },
  { d: 'Sun', labor: 860, pct: 27 },
  { d: 'Mon', labor: 610, pct: 28 },
  { d: 'Tue', labor: 600, pct: 29 },
  { d: 'Wed', labor: 650, pct: 26 },
  { d: 'Thu', labor: 690, pct: 26 },
  { d: 'Fri', labor: 840, pct: 22 },
]

const STEPS = 10
// Delay before each step (step 1 waits startDelay)
const DELAYS = [600, 1300, 1300, 900, 2300, 900, 900, 900, 1800, 900]

export default function ReportPreview({ className, title = 'Sales vs. labor' }: { className?: string; title?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 1600, finalStep: 0 })

  const week = step === 8 || step === 9 ? 1 : 0
  const days = WEEKS[week].days
  const sales = days.reduce((s, x) => s + x.sales, 0)
  const labor = days.reduce((s, x) => s + x.labor, 0)
  const pct = ((labor / sales) * 100).toFixed(1)
  const tip = step === 2 || step === 1
  const panel = step === 4 || step === 5
  const hot = (x: Day) => x.labor / x.sales > 0.3

  const CURSOR: Record<number, Point | null> = {
    0: at('next'),
    1: at('bar-6', 0.5, 0.35),
    2: at('bar-6', 0.5, 0.35),
    3: at('forecast'),
    4: at('forecast'),
    5: at('close'),
    6: at('close'),
    7: at('prev'),
    8: at('prev'),
    9: at('next'),
    10: at('next'),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      {/* The report's header: title, then the period it stands on and its Forecast */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-warm-100 px-5 py-3.5">
        <span className="min-w-0">
          <span className="block text-[17px] font-semibold leading-tight">{title}</span>
          <span className="block truncate text-[12.5px] text-warm-500">Main St · sales from Square</span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          <span className="inline-flex h-8 items-center rounded-full border border-warm-200 bg-white pl-3 text-[12.5px] font-medium shadow-[0_1px_2px_rgba(27,26,25,0.06)]">
            <CalendarDays className="mr-1.5 h-3.5 w-3.5 text-warm-500" />
            <span key={week} className={cn('tabular-nums', animate && 'pv-fade-in')}>
              {WEEKS[week].title}
            </span>
            <span className="ml-2.5 h-4 w-px bg-warm-200" />
            <span data-wb="prev" className="relative inline-flex h-8 w-7 items-center justify-center rounded-full text-warm-600">
              <ChevronLeft className="h-4 w-4" />
              <Press on={animate && step === 8} delay={0} />
            </span>
            <span data-wb="next" className="relative mr-1 inline-flex h-8 w-7 items-center justify-center rounded-full text-warm-600">
              <ChevronRight className="h-4 w-4" />
              <Press on={animate && step === 10} delay={0} />
            </span>
          </span>
          <span
            data-wb="forecast"
            title="Forecast"
            className={cn(
              'relative inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-300',
              panel ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200 bg-white text-warm-700',
            )}
          >
            <TrendingUp className="h-4 w-4" />
            <Press on={animate && step === 4} delay={0} />
          </span>
        </span>
      </div>

      {/* The figures */}
      <div className="grid grid-cols-3 gap-2.5 px-5 pt-4">
        {[
          { l: 'Sales', v: money(sales), Icon: DollarSign },
          { l: 'Labor', v: money(labor), Icon: Users },
          { l: 'Labor %', v: `${pct}%`, Icon: Percent },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-warm-100 px-3 py-2.5">
            <div className="flex items-center gap-2 whitespace-nowrap text-[12px] text-warm-500">
              <span className="hidden h-6 w-6 items-center justify-center rounded-lg bg-warm-100 text-warm-700 @md:inline-flex">
                <s.Icon className="h-3.5 w-3.5" />
              </span>
              {s.l}
            </div>
            <div key={`${s.l}${week}`} className={cn('mt-1 text-[19px] font-semibold tabular-nums tracking-tight @md:text-[21px]', animate && 'pv-fade-in')}>
              {s.v}
            </div>
          </div>
        ))}
      </div>

      {/* The chart card: sales and labor a day, labor % over each day */}
      <div className="relative mx-5 mb-4 mt-3 rounded-2xl border border-warm-100 px-3.5 pb-2.5 pt-3">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="font-semibold">Sales and labor by day</span>
          <span className="flex items-center gap-3 text-warm-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-forest-200" /> Sales
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-warm-950" /> Labor
            </span>
          </span>
        </div>
        <div className="relative mt-2 h-[150px]">
          {/* Dashed hairlines, as the app's charts draw them */}
          {[0, 1, 2, 3].map((g) => (
            <span key={g} className="absolute inset-x-0 border-t border-dashed border-warm-200" style={{ bottom: `${(g / 3) * 100}%` }} />
          ))}
          <div className="absolute inset-0 flex items-end gap-2 @md:gap-3">
            {days.map((x, i) => {
              const dayPct = Math.round((x.labor / x.sales) * 100)
              const isHot = hot(x)
              const lit = i === 6 && tip && week === 0
              return (
                <div key={x.d} className="flex h-full flex-1 flex-col items-center justify-end">
                  <span className={cn('mb-1 text-[11.5px] font-semibold tabular-nums transition-colors duration-300', isHot ? 'text-bad-600' : 'text-warm-400')}>{dayPct}%</span>
                  <div data-wb={`bar-${i}`} className={cn('flex w-full items-end justify-center gap-[3px] rounded-md transition-colors duration-200', lit && 'bg-warm-100/70')}>
                    <span className="w-[42%] rounded-t-[5px] bg-forest-200 transition-[height] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]" style={{ height: `${(x.sales / MAX) * 112}px` }} />
                    <span
                      className={cn('w-[42%] rounded-t-[5px] transition-[height,background-color] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', isHot ? 'bg-bad-500' : 'bg-warm-950')}
                      style={{ height: `${(x.labor / MAX) * 112}px` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          {/* Sunday's tooltip */}
          <div
            className={cn(
              'pointer-events-none absolute right-0 top-1 z-10 w-[176px] rounded-xl bg-warm-950 px-3 py-2.5 text-white shadow-[0_18px_36px_-16px_rgba(27,26,25,0.6)] transition-[opacity,translate] duration-300',
              animate && tip ? 'translate-y-0 opacity-100 delay-500' : 'translate-y-1 opacity-0',
            )}
          >
            <div className="text-[12.5px] font-semibold">Sun, Dec 6</div>
            <div className="mt-1 flex justify-between text-[12px] text-white/70">
              <span>Sales</span>
              <span className="tabular-nums text-white">$3,150</span>
            </div>
            <div className="flex justify-between text-[12px] text-white/70">
              <span>Labor</span>
              <span className="tabular-nums text-white">$1,080</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-white/15 pt-1 text-[12px]">
              <span className="text-white/70">Labor %</span>
              <span className="font-semibold tabular-nums text-[#FCA5A5]">34%</span>
            </div>
          </div>
        </div>
        <div className="mt-1.5 flex gap-2 @md:gap-3">
          {days.map((x) => (
            <span key={x.d} className="flex-1 text-center text-[12px] text-warm-500">
              {x.d}
            </span>
          ))}
        </div>
      </div>

      {/* The Forecast panel, on the right rail */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-0 right-0 top-[61px] z-20 w-[262px] max-w-[78%] border-l border-warm-100 bg-white px-4 py-3.5 shadow-[-24px_0_48px_-32px_rgba(27,26,25,0.5)] transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && panel ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0',
        )}
      >
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold">Forecast</span>
          <span data-wb="close" className="relative inline-flex h-7 w-7 items-center justify-center rounded-full text-warm-500">
            <X className="h-4 w-4" />
            <Press on={animate && step === 6} delay={0} />
          </span>
        </div>
        <div className="mt-2 inline-flex h-7 items-center rounded-full bg-warm-100 p-0.5 text-[12px]">
          <span className="inline-flex h-6 items-center rounded-full bg-white px-2.5 font-semibold shadow-[0_1px_2px_rgba(27,26,25,0.12)]">Next 7 days</span>
          <span className="px-2.5 text-warm-500">Next 4 weeks</span>
        </div>
        <div>
          <div className="mt-3 space-y-2.5">
            <div>
              <div className="text-[12px] text-warm-500">Labor on the schedule</div>
              <div className="text-[18px] font-semibold tabular-nums">$5,230</div>
              <div className="text-[11.5px] text-warm-500">38 published · 4 drafts · 2 open</div>
            </div>
            <div>
              <div className="flex items-baseline justify-between text-[12px] text-warm-500">
                <span>Sales forecast</span>
                <span className="tabular-nums">$19.4K – $21.1K</span>
              </div>
              <div className="text-[18px] font-semibold tabular-nums">$20.3K</div>
            </div>
          </div>
          <div className="mt-3 flex h-[54px] items-end gap-1.5">
            {AHEAD.map((d) => (
              <span key={d.d} className="flex flex-1 flex-col items-center gap-1">
                <span className={cn('w-full rounded-t-[4px]', d.heavy ? 'bg-warn-500' : 'bg-warm-950')} style={{ height: `${(d.labor / 1000) * 40}px` }} />
                <span className="text-[10.5px] text-warm-500">{d.d}</span>
              </span>
            ))}
          </div>
          <div className="mt-2.5 rounded-xl bg-warn-50 px-2.5 py-2 text-[12px] leading-snug text-warn-700">
            <b className="font-semibold">Sat</b> runs heavy at 32%: $980 of labor for about $3.1K of sales, against 26.5% usually.
          </div>
        </div>
      </div>

      <Pointer at={cursor} />
    </div>
  )
}
