'use client'

import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { useInView, usePrefersReducedMotion, useSequence } from '@/components/previews/useSequence'
import { cn } from '@/lib/utils'
import { Face, ProductTile, type Art, type Person } from './homeBits'
import { Bar, Chip, Pointer, PublishButton, nudge, useFollow, useSpots, type Color, type Point } from '@/components/marketing/schedule/weekParts'

/*
 * The home page's schedule, played (2026-12-07, the owner: "can you also somehow animate 'Build the
 * week by dragging it together' schedule?", then: the pointer wasn't on its targets, the picking had
 * no selection box, and "i kinda hate how it starts blank"). One loop, starting and ending on a full,
 * published week, every move one the app's schedule makes:
 *   1–3   a plain drag from an empty spot draws the selection box over four shifts, which turn the
 *         accent with a tick as the box reaches them, and the bar says "4 shifts selected"
 *   4–6   they are picked up as a stack of cards, carried a day on (the cells they land in light up)
 *         and dropped; moved shifts are drafts, so the bar says "4 shifts to publish"
 *   7     Publish
 *   8–12  the next week, empty: the Standard week template is dragged onto it (the week washes with
 *         the drop's note), its 18 shifts drop in Monday first as drafts, Publish
 *   13    the pointer presses ‹, and the loop starts again on the first week (step 0 is that frame)
 * The pointer goes to where things are: every target carries `data-wb` and is measured inside the
 * grid's box (again on a resize). Reduced motion gets the full week with no pointer or bars.
 */

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
/** The vendors' deliveries in each week, by day: a picture of what arrives. */
const DELIVERIES: Record<number, { art: Art; tip: string }> = {
  1: { art: 'paper_bag', tip: 'Rise Bakery · 48 pastries' },
  3: { art: 'milk_carton', tip: 'Bluebird Dairy · oat milk' },
  4: { art: 'coffee_beans', tip: 'Northside Roasters' },
}
const WEEKS = [
  { title: 'December 7 – 13', first: 7 },
  { title: 'December 14 – 20', first: 14 },
]

const ROWS: { name: string; sub: string; who?: Person }[] = [
  { name: 'Open shifts', sub: '2 to fill' },
  { name: 'Maya Chen', sub: 'Shift lead', who: 'maya' },
  { name: 'Luis Romero', sub: 'Barista', who: 'luis' },
  { name: 'Priya Nair', sub: 'Barista', who: 'priya' },
  { name: 'Jordan Lee', sub: 'Barista · training', who: 'jordan' },
  { name: 'Rosa Diaz', sub: 'Barista', who: 'rosa' },
]

type Shift = { id: string; row: number; day: number; time: string; label: string; color: Color; tasks?: number; moves?: boolean; pickDelay?: number }
const s = (id: string, row: number, day: number, time: string, label: string, color: Color, more: Partial<Shift> = {}): Shift => ({ id, row, day, time, label, color, ...more })

/** The Standard week: 18 shifts. The four that `moves` are boxed and dragged a day on in the first week. */
const SHIFTS: Shift[] = [
  s('o1', 0, 3, '11a–7p', 'Barista', 'amber'),
  s('o2', 0, 5, '7a–3p', 'Barista', 'amber'),
  s('m1', 1, 0, '6:30a–2:30p', 'Opening', 'blue', { tasks: 14 }),
  s('m2', 1, 1, '6:30a–2:30p', 'Opening', 'blue', { moves: true, pickDelay: 120 }),
  s('m3', 1, 2, '6:30a–2:30p', 'Opening', 'blue', { moves: true, pickDelay: 300 }),
  s('l1', 2, 1, '11a–7p', 'Mid', 'green', { moves: true, pickDelay: 380 }),
  s('l2', 2, 2, '11a–7p', 'Mid', 'green', { moves: true, pickDelay: 520 }),
  s('l3', 2, 6, '6:30a–2:30p', 'Opening', 'blue', { tasks: 14 }),
  s('p1', 3, 0, '2p–10p', 'Closing', 'purple'),
  s('p2', 3, 1, '2p–10p', 'Closing', 'purple'),
  s('p3', 3, 4, '2p–10p', 'Closing', 'purple'),
  s('p4', 3, 5, '2p–10p', 'Closing', 'purple'),
  s('j1', 4, 0, '7a–3p', 'Training', 'pink'),
  s('j2', 4, 2, '7a–3p', 'Training', 'pink'),
  s('j3', 4, 3, '3p–10p', 'Closing', 'purple'),
  s('r1', 5, 3, '6:30a–2:30p', 'Opening', 'blue', { tasks: 14 }),
  s('r2', 5, 4, '2p–10p', 'Closing', 'purple'),
  s('r3', 5, 6, '7a–3p', 'Opening', 'blue'),
]

const STEPS = 13
// Delay before each step (useSequence reads [n - 1] for step n; step 1 waits startDelay)
const DELAYS = [0, 900, 1100, 700, 800, 800, 900, 1500, 800, 1000, 1100, 1300, 1600]

export default function WeekBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const reduced = usePrefersReducedMotion()
  const step = useSequence(STEPS, { inView, ms: DELAYS, holdMs: 1400, startDelay: 900 })
  const boxRef = useRef<HTMLDivElement | null>(null)
  const { spots, at } = useSpots(boxRef, step)

  // The second week from 9; the loop goes back to the first at 0, the pointer pressing ‹
  const week = step >= 9 ? 1 : 0
  const animate = !reduced
  // First week: the four boxed shifts move a day on at 6 and are drafts until Publish at 7
  const moved = week === 0 && step >= 6 && step <= 8
  const movedDraft = moved && step === 6
  // Second week: empty until the template drops at 11, drafts until Publish at 12
  const loaded = week === 0 || step >= 11
  const secondDraft = week === 1 && step === 11
  const picked = week === 0 && step >= 2 && step <= 5
  const carried = step === 4 || step === 5
  const dayOf = (x: Shift) => (x.moves && moved ? x.day + 1 : x.day)
  const landing = step === 5 ? new Set(SHIFTS.filter((x) => x.moves).map((x) => `${x.row}-${x.day + 1}`)) : null

  // The selection box: from an empty spot (Open shifts, Tuesday) to the far corner of Luis's Wednesday
  const boxFrom = at('cell-0-1', 0.18, 0.3)
  const boxTo = at('cell-2-2', 0.94, 0.92)

  const CURSOR: Record<number, Point | null> = {
    0: at('prev'),
    1: boxFrom,
    2: boxTo,
    3: at('cell-1-2'),
    4: at('cell-1-2'),
    5: at('cell-1-3'),
    6: at('publish-4'),
    7: nudge(at('publish-4'), 150, 10),
    8: at('next'),
    9: at('tpl'),
    10: at('cell-2-3', 0.5, 0.2),
    11: at('publish-18'),
    12: nudge(at('publish-18'), 150, 10),
    13: at('prev'),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null
  const grabbing = step === 2 || step === 4 || step === 5 || step === 10
  useFollow(ref, cursor)
  const stack = step === 5 ? at('cell-1-3') : at('cell-1-2')
  const ghost = step === 10 ? at('cell-2-3', 0.5, 0.2) : at('tpl')

  return (
    <div ref={ref} className="relative overflow-x-auto rounded-3xl bg-white shadow-[0_40px_80px_-48px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.06)]">
      <div ref={boxRef} className="relative grid min-w-[1060px] grid-cols-[minmax(0,1fr)_240px] overflow-hidden rounded-3xl">
        <div className="border-r border-warm-100">
          <div className="flex h-[60px] items-center gap-3 border-b border-warm-100 px-[18px]">
            <span className="flex items-center gap-1">
              <span data-wb="prev" className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-warm-200 text-warm-700">
                <ChevronLeft className="h-4 w-4" />
                {animate && step === 13 && <span className="pv-tap" style={{ animationDelay: '1300ms' }} />}
              </span>
              <span data-wb="next" className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-warm-200 text-warm-700">
                <ChevronRight className="h-4 w-4" />
                {animate && step === 8 && <span className="pv-tap" style={{ animationDelay: '650ms' }} />}
              </span>
            </span>
            <span key={week} className="pv-fade-in text-[19px] font-semibold text-warm-950">
              {WEEKS[week].title}
            </span>
            <span className="text-sm text-warm-500">Main St</span>
            <span className="ml-auto flex gap-1.5 text-[13.5px] text-warm-700">
              <span className="inline-flex h-8 items-center rounded-full border border-warm-200 px-3">Stamp</span>
              <span className="inline-flex h-8 items-center rounded-full border border-warm-200 px-3">Assign</span>
              <span className="inline-flex h-8 items-center rounded-full border border-warm-200 px-3">Day · Week · Month</span>
            </span>
          </div>
          <div className="grid grid-cols-[150px_repeat(7,minmax(0,1fr))]">
            <div className="h-11 border-b border-warm-100" />
            {DAY_NAMES.map((name, di) => (
              <div key={name} className="flex h-11 items-center justify-between gap-1 border-b border-l border-warm-100 px-2">
                <span className="text-[13px]">
                  <span className="font-semibold text-warm-950">{name}</span> <span className="text-warm-500">{WEEKS[week].first + di}</span>
                </span>
                {DELIVERIES[di] && (
                  <span title={DELIVERIES[di].tip}>
                    <ProductTile art={DELIVERIES[di].art} size={22} tint="#F2F0ED" className="rounded-md" />
                  </span>
                )}
              </div>
            ))}
            {ROWS.map((r, ri) => (
              <div key={r.name} className="contents">
                <div className="flex h-16 items-center gap-2.5 border-b border-warm-100 px-3">
                  {r.who ? <Face who={r.who} size={30} /> : <span className="h-[30px] w-[30px] shrink-0 rounded-full border-[1.5px] border-dashed border-warm-400" />}
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-semibold text-warm-950">{r.name}</span>
                    <span className="block truncate text-[12px] text-warm-500">{r.sub}</span>
                  </span>
                </div>
                {DAY_NAMES.map((_, di) => {
                  const here = loaded ? SHIFTS.filter((x) => x.row === ri && dayOf(x) === di) : []
                  const lit = landing?.has(`${ri}-${di}`)
                  return (
                    <div key={di} data-wb={`cell-${ri}-${di}`} className={cn('h-16 border-b border-l border-warm-100 p-[5px] transition-colors duration-200', lit && 'bg-forest-50')}>
                      <div key={`w${week}`} className={cn('h-full', animate && (step === 9 || step === 0) && 'pv-fade-in')}>
                        {here.map((x) => (
                          <Chip
                            key={`${week}:${x.id}:${moved && x.moves ? 'moved' : 'home'}`}
                            shift={x}
                            draft={(movedDraft && !!x.moves) || secondDraft}
                            picked={picked && !!x.moves}
                            carried={carried && !!x.moves}
                            land={animate && step === 6 && !!x.moves}
                            dropDelay={animate && step === 11 ? x.day * 70 + x.row * 25 : null}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#FCFBFA] p-4">
          <div className="text-[15px] font-semibold text-warm-950">Templates</div>
          <p className="mt-1 text-[12.5px] leading-snug text-warm-500">Drag a template onto the week to load its shifts as drafts.</p>
          <div data-wb="tpl" className="mt-3">
            <TemplateCard className={cn('transition-opacity duration-300', step === 10 && 'opacity-35')} />
          </div>
          <div className="mt-2.5 rounded-[14px] border border-warm-100 bg-white p-3">
            <div className="text-[14px] font-semibold text-warm-950">Holiday week</div>
            <div className="mt-1.5 text-[12.5px] text-warm-500">22 shifts · closed Dec 25</div>
          </div>
          <div className="mt-5 text-[15px] font-semibold text-warm-950">Requests</div>
          <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-warm-100 bg-white p-2.5">
            <Face who="priya" size={28} />
            <span className="text-[12.5px] leading-snug text-warm-700">
              <b className="font-semibold text-warm-950">Priya</b> wants to trade Saturday’s close with Luis
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-warm-100 bg-white p-2.5">
            <Face who="rosa" size={28} />
            <span className="text-[12.5px] leading-snug text-warm-700">
              <b className="font-semibold text-warm-950">Rosa</b> asked for Dec 24 – 26 off
            </span>
          </div>
        </div>

        {/* The selection box, drawn by the drag */}
        {animate && boxFrom && boxTo && (
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute z-10 rounded-md border border-forest-500 bg-forest-500/10 transition-[width,height,opacity] ease-out',
              step === 2 ? 'opacity-100 duration-700' : 'opacity-0 duration-200',
            )}
            style={{
              left: boxFrom.left,
              top: boxFrom.top,
              width: step === 2 ? boxTo.left - boxFrom.left : 0,
              height: step === 2 ? boxTo.top - boxFrom.top : 0,
            }}
          />
        )}

        {/* The week washed while the template is over it, with the drop's note */}
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute bottom-0 left-[150px] right-[240px] top-[104px] transition-opacity duration-300', step === 10 ? 'opacity-100' : 'opacity-0')}
        >
          <div className="absolute inset-1.5 rounded-2xl border-2 border-dashed border-forest-400 bg-forest-50/70" />
          <div className="absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-4 py-2.5 text-center shadow-[0_16px_32px_-18px_rgba(27,26,25,0.45),0_0_0_1px_rgba(27,26,25,0.08)]">
            <div className="text-[14px] font-semibold text-warm-950">Let go to load Standard week</div>
            <div className="text-[12.5px] text-warm-500">18 shifts into Dec 14 – 20, as drafts</div>
          </div>
        </div>

        {/* The template card in the hand */}
        {animate && ghost && (
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute z-10 w-[208px] transition-[left,top,opacity,rotate,scale] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
              step === 10 ? '-rotate-3 scale-95 opacity-100' : 'opacity-0',
            )}
            style={step === 10 ? { left: ghost.left - 24, top: ghost.top - 14 } : { left: (spots.tpl?.x ?? 0), top: (spots.tpl?.y ?? 0) }}
          >
            <TemplateCard lifted />
          </div>
        )}

        {/* Four shifts in the hand, carried a day on */}
        {animate && stack && (
          <div
            aria-hidden="true"
            className={cn('pointer-events-none absolute z-10 w-[110px] transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', carried ? 'opacity-100' : 'opacity-0')}
            style={{ left: stack.left - 22, top: stack.top - 14 }}
          >
            <div className="absolute left-2 top-2 h-[50px] w-[100px] rounded-[9px] bg-ok-100 ring-1 ring-warm-950/10" />
            <div className="absolute left-1 top-1 h-[50px] w-[100px] rounded-[9px] bg-ok-100 ring-1 ring-warm-950/10" />
            <div className="relative h-[50px] w-[100px] rounded-[9px] bg-forest-100 px-2 py-1.5 shadow-[0_18px_30px_-12px_rgba(27,26,25,0.55)] ring-1 ring-warm-950/10">
              <span className="block text-[12px] font-semibold text-warm-950">6:30a–2:30p</span>
              <span className="block text-[11px] text-warm-600">Maya Chen</span>
              <span className="absolute -right-2 -top-2 inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-warm-950 px-1.5 text-[11.5px] font-bold text-white">4</span>
            </div>
          </div>
        )}

        {/* The bars at the foot of the week */}
        {animate && (
          <div className="pointer-events-none absolute bottom-[18px] left-[calc((100%-240px)/2+75px)]">
            <Bar on={step >= 3 && step <= 5}>
              <span className="mr-2.5 text-[14px] font-semibold">4 shifts selected</span>
              <span className="inline-flex h-[34px] items-center rounded-full px-3 text-[13.5px]">Edit</span>
              <span className="inline-flex h-[34px] items-center rounded-full px-3 text-[13.5px]">Copy</span>
              <span className="inline-flex h-[34px] items-center rounded-full px-3 text-[13.5px]">Flag</span>
              <span className="inline-flex h-[34px] items-center rounded-full bg-white px-3.5 text-[13.5px] font-semibold text-warm-950">Publish</span>
            </Bar>
            <Bar on={step === 6}>
              <span className="mr-2.5 text-[14px] font-semibold">4 shifts to publish</span>
              <PublishButton spot="publish-4" tap={step === 6} />
            </Bar>
            <Bar on={step === 11}>
              <span className="mr-2.5 text-[14px] font-semibold">18 shifts to publish</span>
              <PublishButton spot="publish-18" tap={step === 11} />
            </Bar>
            <Bar on={step === 7 || step === 12} className="bg-ok-700 pr-[18px]">
              <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
              <span className="text-[14px] font-semibold">Published. The team has it on their phones.</span>
            </Bar>
          </div>
        )}

        <Pointer at={cursor} rest={boxFrom} grabbing={grabbing} />
      </div>
    </div>
  )
}

function TemplateCard({ className, lifted }: { className?: string; lifted?: boolean }) {
  return (
    <div className={cn('rounded-[14px] bg-white p-3', lifted ? 'shadow-[0_24px_40px_-18px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.1)]' : 'shadow-[0_0_0_1px_rgba(27,26,25,0.08)]', className)}>
      <div className="text-[14px] font-semibold text-warm-950">Standard week</div>
      <span className="mt-1 inline-flex h-5 items-center whitespace-nowrap rounded-full bg-forest-50 px-1.5 text-[11px] font-semibold text-forest-700">Auto-schedule</span>
      <div className="mt-1.5 text-[12.5px] leading-snug text-warm-600">4 people a day · 6 AM – 10 PM · 2 open</div>
      <div className="mt-0.5 text-[12.5px] text-warm-500">18 shifts · fits everyone’s availability</div>
    </div>
  )
}
