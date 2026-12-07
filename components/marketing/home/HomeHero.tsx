'use client'

import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Backdrop from '@/components/visual/Backdrop'
import GradientStage from '@/components/visual/GradientStage'
import StoreBadges from '@/components/marketing/StoreBadges'
import Segments from '@/components/marketing/Segments'
import { SauceMark } from '@/components/previews/sauceBits'
import { CTA_DEMO, CTA_PRIMARY, DEMO_PATH, REGISTER_URL } from '@/lib/site'
import { cn } from '@/lib/utils'
import { BadgeDisc, Face, ProductTile, StatusPill, type Tone } from './homeBits'

/*
 * The home page's hero, "A, take two" of the sketches (the owner, 2026-12-07: the first A, "From first
 * application to first promotion.", was long and didn't say what Fork does; they liked Homebase's
 * "Schedule. Manage. Pay." rhythm but not its words). Four words, each a part of Fork, then "All in
 * one app."; each word is a button that opens Jordan's file on that part, so the headline and the
 * picture say the same thing.
 *
 * Jordan's file is the app's record of one person, step by step, as the app keeps it: the
 * application with its AI read, the hire, the paperwork, the course and its badge, the first
 * (training) shift, the 90-day review, the raise, the next check-in. Only things the app does.
 */

type Group = 'Hire' | 'Train' | 'Schedule' | 'Grow'
type Step = { key: string; group?: Group; date: string; title: string; line: string; pill: string; tone: Tone; future?: boolean; rows: [string, string][] }

const STEPS: Step[] = [
  { key: 'applied', group: 'Hire', date: 'Mar 2', title: 'Applied', line: 'From your job board, with a résumé', pill: 'AI summary', tone: 'brand', rows: [['Summary', '2 years at a café, weekends free'], ['Interview', 'Thu, Mar 5 · 2:00 PM with Ana'], ['Scorecard', 'Would hire · 4 of 5']] },
  { key: 'hired', date: 'Mar 9', title: 'Hired', line: 'Offer letter signed on the phone', pill: 'Signed', tone: 'ok', rows: [['Job', 'Barista · Main St'], ['I-9 and W-4', 'On file'], ['Food handler card', 'Until Mar 2029']] },
  { key: 'trained', group: 'Train', date: 'Mar 14', title: 'Trained', line: 'Barista basics and the cash handling policy', pill: 'Badge earned', tone: 'warn', rows: [['Barista basics', '10 of 10 pages · 5 of 5 right'], ['Cash handling policy', 'Acknowledged · v3'], ['Badges', 'Latte art, Food safe']] },
  { key: 'shift', group: 'Schedule', date: 'Mar 15', title: 'First shift', line: 'Friday’s opening: the checklist and a delivery', pill: '3 of 5 done', tone: 'brand', rows: [] },
  { key: 'review', group: 'Grow', date: 'Jun 9', title: '90-day review', line: 'Jordan’s self review next to yours', pill: 'Shared', tone: 'brand', rows: [['Rating', 'You 5 · Jordan 4'], ['Shout-outs', '3 from the team'], ['Goals', 'Latte art 2 · weekend closes']] },
  { key: 'raise', date: 'Jun 12', title: 'Raise', line: '$18.00 → $19.50 an hour', pill: 'Approved', tone: 'ok', rows: [['Starts', 'Jun 15'], ['Approved by', 'Dana Kim, owner'], ['Payroll', 'Marked updated']] },
  { key: 'next', date: 'Dec 9', title: 'Next: 6-month check-in', line: 'A 1:1 with Ana, booked', pill: 'In 2 days', tone: 'neutral', future: true, rows: [['Talking points', '2 from Jordan, 1 from Ana'], ['Still open', 'Learn the grinder setup'], ['Reminder', 'Both get it the day before']] },
]

const GROUP_OF: Record<string, Group> = (() => {
  const map: Record<string, Group> = {}
  let g: Group = 'Hire'
  for (const s of STEPS) {
    if (s.group) g = s.group
    map[s.key] = g
  }
  return map
})()

const VERBS: { word: string; opens: string }[] = [
  { word: 'Hire.', opens: 'hired' },
  { word: 'Train.', opens: 'trained' },
  { word: 'Schedule.', opens: 'shift' },
  { word: 'Grow.', opens: 'raise' },
]

export default function HomeHero() {
  const [open, setOpen] = useState('shift')
  const openGroup = open ? GROUP_OF[open] : null

  return (
    <section className="relative overflow-hidden border-b border-warm-100">
      <Backdrop />
      <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
          <div className="relative z-10 lg:pt-14">
            <h1 className="text-[3.25rem] font-semibold leading-[1.04] tracking-[-0.03em] text-warm-950 md:text-6xl lg:text-[4.25rem]">
              {VERBS.map((v) => {
                const on = openGroup === GROUP_OF[v.opens]
                return (
                  <span key={v.word}>
                    <button
                      type="button"
                      onClick={() => setOpen(v.opens)}
                      aria-pressed={on}
                      className={cn(
                        'cursor-pointer underline decoration-[4px] underline-offset-[10px] transition-[color,text-decoration-color] duration-300 hover:text-forest-600',
                        on ? 'text-forest-700 decoration-forest-300' : 'decoration-transparent',
                      )}
                    >
                      {v.word}
                    </button>{' '}
                  </span>
                )
              })}
              <span className="mt-1 block text-warm-400">All in one app.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-warm-600 md:text-xl lg:max-w-[29rem]">
              Fork is the team app for cafés, restaurants and shops: hiring and paperwork, training, schedules and the time clock, reviews and write-ups. Order from your vendors in the same app, free.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href={REGISTER_URL} target="_blank">
                <Button size="lg" className="h-11 px-6 text-base">
                  {CTA_PRIMARY}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link href={DEMO_PATH}>
                <Button variant="outline" size="lg" className="h-11 px-6 text-base">
                  {CTA_DEMO}
                </Button>
              </Link>
            </div>

            <Link href="/ai-assistant" className="group mt-7 inline-flex items-center gap-2.5 text-[15px] text-warm-600 hover:text-warm-950">
              <SauceMark size={26} title={null} />
              <span>Or just ask Sauce, the AI assistant, to do any of it.</span>
              <ArrowRight className="h-3.5 w-3.5 text-warm-400 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <p className="mt-4 text-sm text-warm-500">Ordering from vendors is free · Team plans from $39 per location</p>
            <StoreBadges size="sm" className="mt-6" />
          </div>

          <div className="on-gradient relative lg:static">
            <GradientStage />
            <JordansFile open={open} setOpen={setOpen} openGroup={openGroup} />
          </div>
        </div>

        <div className="mt-16 border-t border-warm-100 pt-8">
          <Segments label="Built for" />
        </div>
      </div>
    </section>
  )
}

function JordansFile({ open, setOpen, openGroup }: { open: string; setOpen: (k: string) => void; openGroup: Group | null }) {
  return (
    <div className="relative rounded-[26px] bg-white p-5 pb-3 shadow-[0_40px_80px_-40px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.06)] md:p-6 md:pb-4">
      <div className="flex items-center gap-3.5 border-b border-warm-100 px-1 pb-4">
        <Face who="jordan" size={52} />
        <div className="min-w-0 flex-1">
          <div className="text-[19px] font-semibold text-warm-950">Jordan Lee</div>
          <div className="mt-0.5 text-sm text-warm-500">Barista · Main St · with you since Mar 9</div>
        </div>
        <div className="hidden gap-1.5 sm:flex" aria-label="Badges">
          <BadgeDisc kind="latte" />
          <BadgeDisc kind="safe" />
          <BadgeDisc kind="team" />
        </div>
      </div>

      <ol className="pt-1">
        {STEPS.map((s, i) => {
          const active = open === s.key
          const detailId = `jordan-${s.key}`
          return (
            <li key={s.key}>
              {s.group && (
                <div className="flex items-center gap-2.5 px-1 pb-0.5 pt-3">
                  <span className={cn('text-[13px] font-bold transition-colors duration-300', openGroup === s.group ? 'text-forest-700' : 'text-warm-950')}>{s.group}</span>
                  <span className="h-px flex-1 bg-warm-100" />
                </div>
              )}
              <div className="grid grid-cols-[52px_16px_minmax(0,1fr)] gap-x-2.5">
                <div className="pt-3 text-[13px] tabular-nums text-warm-500">{s.date}</div>
                <div className="relative flex justify-center">
                  <span className={cn('absolute w-0.5 bg-warm-200', i === 0 ? 'top-5 bottom-0' : i === STEPS.length - 1 ? 'top-0 h-5' : 'inset-y-0')} />
                  <span
                    className={cn(
                      'relative mt-[15px] h-3 w-3 rounded-full ring-4 ring-white transition-[background-color,transform] duration-300',
                      s.future ? 'border-2 border-warm-400 bg-white' : active ? 'scale-125 bg-forest-600' : 'bg-warm-950',
                    )}
                  />
                </div>
                <div className={cn('my-px rounded-[14px] transition-colors duration-300', active ? 'bg-warm-100/70' : 'hover:bg-warm-50')}>
                  <button
                    type="button"
                    onClick={() => setOpen(active ? '' : s.key)}
                    aria-expanded={active}
                    aria-controls={detailId}
                    className="block w-full cursor-pointer rounded-[14px] px-3 py-2 text-left"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={cn('text-[15.5px] font-semibold', s.future ? 'text-warm-600' : 'text-warm-950')}>{s.title}</span>
                      <StatusPill tone={s.tone}>{s.pill}</StatusPill>
                    </span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-warm-500">{s.line}</span>
                  </button>
                  {/* Opens and closes by its height (grid rows 0fr ↔ 1fr), fading as it goes */}
                  <div
                    id={detailId}
                    inert={!active}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
                      active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 pb-3">{s.key === 'shift' ? <FirstShift /> : <Rows rows={s.rows} />}</div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div className="rounded-xl border border-warm-200 bg-white px-3 py-1">
      {rows.map(([label, value], j) => (
        <div key={label} className={cn('flex justify-between gap-4 py-1.5 text-[13.5px]', j < rows.length - 1 && 'border-b border-warm-100')}>
          <span className="text-warm-500">{label}</span>
          <span className="text-right font-medium text-warm-950">{value}</span>
        </div>
      ))}
    </div>
  )
}

/*
 * Jordan's first shift as the app shows it on the day: the opening checklist riding on the shift,
 * ticked as it goes (who and when), and the delivery arriving during it (a vendor's order on the day
 * it arrives, received from the same screen).
 */
const TASKS: { label: string; at?: string; note?: string }[] = [
  { label: 'Alarm off, lights on', at: '6:31' },
  { label: 'Walk-in temperature', at: '6:34', note: '36 °F' },
  { label: 'Dial in the espresso', at: '6:52' },
  { label: 'Pastry case stocked' },
  { label: 'Count the float' },
]

function FirstShift() {
  const done = TASKS.filter((t) => t.at).length
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2.5 rounded-xl border border-warm-200 bg-white px-3 py-2">
        <Face who="maya" size={26} />
        <span className="min-w-0 flex-1 text-[13.5px] text-warm-700">
          <b className="font-semibold text-warm-950">Fri 6:30 AM – 2:30 PM</b> · training with Maya
        </span>
      </div>

      <div className="rounded-xl border border-warm-200 bg-white px-3 pb-1.5 pt-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13.5px] font-semibold text-warm-950">Opening checklist</span>
          <span className="text-[12.5px] tabular-nums text-warm-500">
            {done} of {TASKS.length} done
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-warm-100">
          <div className="h-full rounded-full bg-ok-500" style={{ width: `${(done / TASKS.length) * 100}%` }} />
        </div>
        <ul className="mt-1.5">
          {TASKS.map((t) => (
            <li key={t.label} className="flex items-center gap-2.5 py-1.5 text-[13.5px]">
              {t.at ? (
                <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-warm-950">
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                </span>
              ) : (
                <span className="h-[18px] w-[18px] shrink-0 rounded-full border-[1.5px] border-warm-300" />
              )}
              <span className={cn('min-w-0 flex-1 truncate', t.at ? 'text-warm-950' : 'text-warm-600')}>{t.label}</span>
              {t.note && <span className="font-medium text-ok-700">{t.note}</span>}
              {t.at && <span className="w-9 text-right tabular-nums text-warm-400">{t.at}</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-2.5 rounded-xl border border-warm-200 bg-white px-3 py-2">
        <ProductTile art="milk_carton" size={30} tint="#EEF4FB" className="rounded-lg" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[13.5px] font-semibold text-warm-950">Bluebird Dairy · arriving 7:00 AM</span>
          <span className="block truncate text-[12.5px] text-warm-500">6 cases of oat milk · order #1049</span>
        </span>
        <span className="inline-flex h-7 shrink-0 items-center rounded-full bg-warm-950 px-3 text-[12.5px] font-medium text-white">Receive</span>
      </div>
    </div>
  )
}
