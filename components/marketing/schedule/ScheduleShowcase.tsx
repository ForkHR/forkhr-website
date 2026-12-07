'use client'

import { Check, ChevronLeft, ChevronRight, ClipboardList, ListChecks } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useInView, usePrefersReducedMotion, useSequence } from '@/components/previews/useSequence'
import { LogoMark } from '@/components/navigation/Logo'
import { Face, ProductTile, type Art, type Person } from '@/components/marketing/home/homeBits'
import { cn } from '@/lib/utils'
import { Bar, Chip, DRAFT_HATCH, Pointer, PublishButton, nudge, useFollow, useSpots, type ChipShift, type Point } from './weekParts'

/*
 * The products page's schedule, played (2026-12-07, the owner: the old demo's animations on
 * /products#schedule were "quite cheap and bad", after the home page's WeekBuilder they loved). The
 * home plays building a week (select, drag, a template); this one plays running it, in the same pieces:
 *   1–3   Luis asked to pick up Thursday's open shift: Approve, and the shift goes to Luis's row
 *   4–6   the Closing checklist is dragged from Shift work onto Priya's Friday close, and its pill pops on
 *   7–10  Saturday's open shift is picked up; over Rosa's Saturday the cell says Rosa is off (her time
 *         off is approved), so it goes on to Jordan's Saturday, where it lands as a draft
 *   11–12 Publish, and Jordan's phone gets the push
 *   13    › to the next week, which starts the same way (the loop's step 0 is that frame, a week on)
 * Every target carries `data-wb` and is measured (weekParts' useSpots). Below its full width the week is
 * drawn smaller to fit, down to 72%; narrower than that it scrolls. Reduced motion gets the run week.
 */

const STEPS = 13
// Delay before each step (useSequence reads [n - 1] for step n; step 1 waits startDelay)
const DELAYS = [700, 1300, 800, 1500, 900, 1200, 1300, 700, 1600, 900, 900, 1200, 2600]
const WIDTH = 1088
const NAMES = 140
const RAIL = 216

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DELIVERIES: Record<number, { art: Art; tip: string }> = {
  1: { art: 'paper_bag', tip: 'Rise Bakery · 48 pastries' },
  3: { art: 'milk_carton', tip: 'Bluebird Dairy · oat milk' },
  4: { art: 'coffee_beans', tip: 'Northside Roasters' },
}

// The weeks run on from Monday, December 7, 2026: each loop presses › and starts the next one
const FIRST_MONDAY = Date.UTC(2026, 11, 7)
const dayOf = (week: number, di: number) => new Date(FIRST_MONDAY + (week * 7 + di) * 86400000)
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' })
function weekTitle(week: number) {
  const a = dayOf(week, 0)
  const b = dayOf(week, 6)
  const ma = MONTH.format(a)
  const mb = MONTH.format(b)
  return ma === mb ? `${ma} ${a.getUTCDate()} – ${b.getUTCDate()}` : `${ma} ${a.getUTCDate()} – ${mb} ${b.getUTCDate()}`
}

const ROWS: { name: string; sub: string; who?: Person }[] = [
  { name: 'Open shifts', sub: '' },
  { name: 'Maya Chen', sub: 'Shift lead', who: 'maya' },
  { name: 'Luis Romero', sub: 'Barista', who: 'luis' },
  { name: 'Priya Nair', sub: 'Barista', who: 'priya' },
  { name: 'Jordan Lee', sub: 'New barista', who: 'jordan' },
  { name: 'Rosa Diaz', sub: 'Barista', who: 'rosa' },
]

type Shift = ChipShift & { id: string; row: number; day: number }
const s = (id: string, row: number, day: number, time: string, label: string, color: Shift['color'], tasks?: number): Shift => ({ id, row, day, time, label, color, tasks })
const OPEN_THU = s('o1', 0, 3, '11a–7p', 'Barista', 'amber')
const OPEN_SAT = s('o2', 0, 5, '7a–3p', 'Barista', 'amber')
const PRIYA_FRI = s('p3', 3, 4, '2p–10p', 'Closing', 'purple')
const SHIFTS: Shift[] = [
  OPEN_THU,
  OPEN_SAT,
  s('m1', 1, 0, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('m2', 1, 1, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('m3', 1, 2, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('m4', 1, 4, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('l1', 2, 2, '11a–7p', 'Mid', 'green'),
  s('l2', 2, 4, '11a–7p', 'Mid', 'green'),
  s('l3', 2, 6, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('p1', 3, 0, '2p–10p', 'Closing', 'purple', 11),
  s('p2', 3, 1, '2p–10p', 'Closing', 'purple', 11),
  PRIYA_FRI,
  s('p4', 3, 5, '2p–10p', 'Closing', 'purple', 11),
  s('j1', 4, 0, '7a–3p', 'Training', 'pink'),
  s('j2', 4, 2, '7a–3p', 'Training', 'pink'),
  s('j3', 4, 3, '3p–10p', 'Closing', 'purple', 11),
  s('r1', 5, 3, '6:30a–2:30p', 'Opening', 'blue', 14),
  s('r2', 5, 6, '7a–3p', 'Opening', 'blue'),
]
/** Hours a shift runs, added up per day for the week's foot. */
function hoursOf(time: string) {
  const [a, b] = time.split('–').map((t) => {
    const m = t.match(/^([0-9]+)(?::([0-9]+))?([ap])$/)
    if (!m) return 0
    const h = (Number(m[1]) % 12) + (m[3] === 'p' ? 12 : 0)
    return h + Number(m[2] ?? 0) / 60
  })
  return b - a
}
const DAY_HOURS = DAY_NAMES.map((_, di) => SHIFTS.filter((x) => x.day === di).reduce((sum, x) => sum + hoursOf(x.time), 0))

/** Rosa's approved day off: Saturday. */
const ROSA_OFF = { row: 5, day: 5 }

/** The week drawn smaller to fit its column (down to `min`); narrower than that it keeps its size and scrolls. */
function useFit(outerRef: React.RefObject<HTMLDivElement | null>, innerRef: React.RefObject<HTMLDivElement | null>, min = 0.72) {
  const [fit, setFit] = useState({ scale: 1, height: 0 })
  useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return
    const measure = () => {
      const room = outer.clientWidth
      const k = room / WIDTH
      const scale = k >= 1 ? 1 : k >= min ? k : 1
      setFit({ scale, height: inner.offsetHeight * scale })
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(outer)
    ro.observe(inner)
    return () => ro.disconnect()
  }, [outerRef, innerRef, min])
  return fit
}

export default function ScheduleShowcase({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const reduced = usePrefersReducedMotion()
  const played = useSequence(STEPS, { inView, ms: DELAYS, holdMs: 1200, startDelay: 900 })
  const outerRef = useRef<HTMLDivElement | null>(null)
  const boxRef = useRef<HTMLDivElement | null>(null)
  const fit = useFit(outerRef, boxRef)

  // Reduced motion: the week as it stands once run, with nothing moving
  const animate = !reduced
  const step = animate ? played : 12
  const { spots, at } = useSpots(boxRef, step)

  // Each loop is a week on: › pressed at the last step shows the next week, which the loop then starts on
  const [loops, setLoops] = useState(0)
  const [last, setLast] = useState(step)
  if (step !== last) {
    if (last === STEPS && step === 0) setLoops(loops + 1)
    setLast(step)
  }
  const week = loops + (step === STEPS ? 1 : 0)
  const fresh = step === 0 || step === STEPS

  // What has happened by this step
  const approved = !fresh && step >= 2
  const thuMoved = !fresh && step >= 3
  const checklistOn = !fresh && step >= 6
  const satCarried = step === 8 || step === 9
  const satPlaced = !fresh && step >= 10
  const satDraft = step === 10 || step === 11
  const published = step === 12
  const openLeft = 2 - (thuMoved ? 1 : 0) - (satPlaced ? 1 : 0)

  const where = (x: Shift): { row: number; day: number } => {
    if (x.id === OPEN_THU.id && thuMoved) return { row: 2, day: 3 }
    if (x.id === OPEN_SAT.id && satPlaced) return { row: 4, day: 5 }
    return x
  }

  // Where the pointer goes: every target is measured
  const CURSOR: Record<number, Point | null> = {
    0: at('next'),
    1: at('approve'),
    2: at('requests', 0.88, 0.5),
    3: at('requests', 0.88, 0.5),
    4: at('card-closing', 0.3, 0.5),
    5: at('cell-3-4', 0.55, 0.5),
    6: nudge(at('cell-3-4', 0.55, 0.5), 18, 34),
    7: at('cell-0-5', 0.5, 0.5),
    8: at('cell-5-5', 0.5, 0.55),
    9: at('cell-4-5', 0.5, 0.55),
    10: nudge(at('cell-4-5', 0.5, 0.55), 22, 36),
    11: at('publish'),
    12: nudge(at('publish'), 40, 46),
    13: at('next'),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null
  const grabbing = step === 5 || step === 8 || step === 9
  useFollow(outerRef, cursor, fit.scale)

  // Thursday's open shift on its way to Luis's row
  const thuFrom = spots['cell-0-3']
  const thuTo = spots['cell-2-3']
  const thuFly = step === 2 || step === 3 ? thuTo : thuFrom
  // Saturday's open shift in the hand, over Rosa's day off, then Jordan's free Saturday
  const satHand = step === 8 ? at('cell-5-5', 0.5, 0.55) : step === 9 || step === 10 ? at('cell-4-5', 0.5, 0.55) : at('cell-0-5', 0.5, 0.5)
  // The Closing checklist in the hand, over Priya's Friday close
  const listHand = step === 5 || step === 6 ? at('cell-3-4', 0.55, 0.5) : at('card-closing', 0.3, 0.5)

  const cellW = (spots['cell-0-0']?.w ?? 96) - 10

  return (
    <div ref={ref} className={cn('rounded-[30px] border border-warm-200/70 bg-warm-100/80 p-2', className)}>
      <div ref={outerRef} className="overflow-x-auto rounded-3xl">
        <div style={fit.scale < 1 ? { height: fit.height } : undefined}>
          <div
            ref={boxRef}
            aria-hidden="true"
            className="relative grid select-none overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-48px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.06)]"
            style={{ width: WIDTH, gridTemplateColumns: `minmax(0,1fr) ${RAIL}px`, transform: fit.scale < 1 ? `scale(${fit.scale})` : undefined, transformOrigin: 'top left' }}
          >
            {/* The week */}
            <div className="border-r border-warm-100">
              <div className="flex h-[60px] items-center gap-3 border-b border-warm-100 px-[18px]">
                <span className="flex items-center gap-1">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-warm-200 text-warm-700">
                    <ChevronLeft className="h-4 w-4" />
                  </span>
                  <span data-wb="next" className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-warm-200 text-warm-700">
                    <ChevronRight className="h-4 w-4" />
                    {animate && step === STEPS && <span className="pv-tap" style={{ animationDelay: '1300ms' }} />}
                  </span>
                </span>
                <span key={week} className={cn('text-[19px] font-semibold text-warm-950', week > 0 && 'pv-fade-in')}>
                  {weekTitle(week)}
                </span>
                <span className="text-sm text-warm-500">Main St</span>
                <span className="ml-auto inline-flex h-8 items-center rounded-full bg-warm-100 p-0.5 text-[13px] text-warm-600">
                  <span className="px-3">Day</span>
                  <span className="inline-flex h-7 items-center rounded-full bg-white px-3 font-semibold text-warm-950 shadow-[0_1px_2px_rgba(27,26,25,0.12)]">Week</span>
                  <span className="px-3">Month</span>
                </span>
              </div>

              <div className="grid" style={{ gridTemplateColumns: `${NAMES}px repeat(7, minmax(0, 1fr))` }}>
                <div className="h-11 border-b border-warm-100" />
                {DAY_NAMES.map((name, di) => (
                  <div key={name} className="flex h-11 items-center justify-between gap-1 border-b border-l border-warm-100 px-2">
                    <span className="text-[13px]">
                      <span className="font-semibold text-warm-950">{name}</span>{' '}
                      <span key={week} className={cn('text-warm-500', week > 0 && 'pv-fade-in')}>
                        {dayOf(week, di).getUTCDate()}
                      </span>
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
                    <div className="flex h-16 items-center gap-2 border-b border-warm-100 px-3">
                      {r.who ? <Face who={r.who} size={28} /> : <span className="h-7 w-7 shrink-0 rounded-full border-[1.5px] border-dashed border-warm-400" />}
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-warm-950">{r.name}</span>
                        <span className="block truncate text-[12px] text-warm-500">
                          {ri === 0 ? (openLeft ? `${openLeft} to fill` : 'All filled') : r.sub}
                        </span>
                      </span>
                    </div>
                    {DAY_NAMES.map((_, di) => {
                      const here = SHIFTS.filter((x) => {
                        const w = where(x)
                        return w.row === ri && w.day === di
                      })
                      const rosaOff = ri === ROSA_OFF.row && di === ROSA_OFF.day
                      const warned = rosaOff && step === 8
                      const lit = ri === 4 && di === 5 && step === 9
                      return (
                        <div
                          key={di}
                          data-wb={`cell-${ri}-${di}`}
                          className={cn(
                            'relative h-16 border-b border-l border-warm-100 p-[5px] transition-colors duration-200',
                            warned && 'bg-warn-50 delay-500',
                            lit && 'bg-forest-50 delay-500',
                          )}
                        >
                          <div key={`w${week}`} className={cn('h-full', animate && step === STEPS && 'pv-fade-in')}>
                            {rosaOff && <TimeOff warned={warned} />}
                            {here.map((x) => (
                              <Chip
                                key={`${x.id}:${where(x).row}`}
                                shift={x.id === PRIYA_FRI.id && checklistOn ? { ...x, tasks: 11 } : x}
                                hidden={(x.id === OPEN_THU.id && step === 2) || false}
                                carried={x.id === OPEN_SAT.id && satCarried}
                                draft={x.id === OPEN_SAT.id && satDraft}
                                land={animate && ((x.id === OPEN_THU.id && step === 3) || (x.id === OPEN_SAT.id && step === 10))}
                                target={x.id === PRIYA_FRI.id && step === 5}
                                targetDelay={500}
                                tasksIn={animate && x.id === PRIYA_FRI.id && step === 6}
                              />
                            ))}
                          </div>
                          {/* Over Rosa's day off, the cell says why it isn't the place */}
                          {rosaOff && (
                            <span
                              className={cn(
                                'absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-warn-500 px-2 py-0.5 text-[11.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(27,26,25,0.5)] transition-[opacity,translate] duration-300',
                                warned ? 'translate-y-0 opacity-100 delay-500' : 'translate-y-1 opacity-0',
                              )}
                            >
                              Rosa is off Saturday
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}

                {/* The week's foot: hours a day (the bars float over it) */}
                <div className="flex h-14 items-center px-3 text-[12.5px] font-semibold text-warm-500">Hours</div>
                {DAY_HOURS.map((h, di) => (
                  <div key={di} className="flex h-14 items-center border-l border-warm-100 px-2.5 text-[12.5px] tabular-nums text-warm-500">
                    {h} h
                  </div>
                ))}
              </div>
            </div>

            {/* The rail: what waits on the manager, then what goes on shifts */}
            <div className={cn('bg-[#FCFBFA] p-4 transition-opacity duration-500', published && animate && 'opacity-35 delay-300')}>
              <div data-wb="requests" className="flex items-center gap-2 text-[15px] font-semibold text-warm-950">
                Requests
                <span className={cn('inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11.5px] font-bold transition-colors duration-300', approved ? 'bg-warm-100 text-warm-500' : 'bg-[#DC2626] text-white')}>
                  {approved ? 0 : 1}
                </span>
              </div>
              <div className="relative mt-2 min-h-[86px] rounded-xl border border-warm-100 bg-white p-2.5">
                <div className={cn('transition-opacity duration-300', approved ? 'pointer-events-none opacity-0' : 'opacity-100')}>
                  <div className="flex items-start gap-2.5">
                    <Face who="luis" size={28} />
                    <span className="text-[12.5px] leading-snug text-warm-700">
                      <b className="font-semibold text-warm-950">Luis</b> wants Thursday’s open shift
                      <span className="block text-warm-500">11a–7p · Barista</span>
                    </span>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <span className="inline-flex h-7 flex-1 items-center justify-center rounded-full border border-warm-200 text-[12.5px] text-warm-700">Decline</span>
                    <span data-wb="approve" className="relative inline-flex h-7 flex-1 items-center justify-center rounded-full bg-warm-950 text-[12.5px] font-semibold text-white">
                      Approve
                      {animate && step === 1 && <span className="pv-tap" style={{ animationDelay: '750ms' }} />}
                    </span>
                  </div>
                </div>
                <div className={cn('absolute inset-2.5 flex items-center gap-2.5 transition-opacity duration-300', approved ? 'opacity-100 delay-150' : 'opacity-0')}>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ok-100 text-ok-700">
                    <Check className="h-4 w-4" strokeWidth={2.6} />
                  </span>
                  <span className="text-[12.5px] leading-snug text-warm-700">
                    <b className="font-semibold text-warm-950">Approved.</b> Luis has Thursday, and was told.
                  </span>
                </div>
              </div>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-warm-100 bg-white p-2.5">
                <Face who="rosa" size={28} />
                <span className="min-w-0 flex-1 text-[12.5px] leading-snug text-warm-700">
                  <b className="font-semibold text-warm-950">Rosa</b> is off Saturday
                  <span className="block font-medium text-ok-700">Time off approved</span>
                </span>
              </div>

              <div className="mt-4 text-[15px] font-semibold text-warm-950">Shift work</div>
              <p className="mt-0.5 text-[12.5px] text-warm-500">Drag a list onto a shift.</p>
              <div className="mt-2 space-y-1.5">
                <WorkCard icon={<ListChecks className="h-4 w-4" />} tint="bg-forest-100 text-forest-700" name="Opening checklist" line="14 tasks · on 6 shifts" />
                <div data-wb="card-closing">
                  <WorkCard
                    icon={<ListChecks className="h-4 w-4" />}
                    tint="bg-plum-100 text-plum-600"
                    name="Closing checklist"
                    line={`11 tasks · on ${checklistOn ? 5 : 4} shifts`}
                    className={cn('transition-opacity duration-300', step === 5 && 'opacity-40')}
                  />
                </div>
                <WorkCard icon={<ClipboardList className="h-4 w-4" />} tint="bg-warn-100 text-warn-700" name="Milk & pastry count" line="9 items · count list" />
              </div>
            </div>

            {/* Thursday's open shift on its way to Luis */}
            {animate && thuFly && (
              <div
                className={cn('pointer-events-none absolute z-10 transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', step === 2 ? 'opacity-100' : 'opacity-0')}
                style={{ left: thuFly.x + 5, top: thuFly.y + 5, width: cellW }}
              >
                <div className="rotate-[-2deg] rounded-[9px] shadow-[0_18px_30px_-12px_rgba(27,26,25,0.5)]">
                  <Chip shift={OPEN_THU} />
                </div>
              </div>
            )}

            {/* Saturday's open shift in the hand */}
            {animate && satHand && (
              <div
                className={cn('pointer-events-none absolute z-10 transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', satCarried ? 'opacity-100' : 'opacity-0')}
                style={{ left: satHand.left - 30, top: satHand.top - 22, width: cellW }}
              >
                <div className="rotate-[-3deg] rounded-[9px] shadow-[0_18px_30px_-12px_rgba(27,26,25,0.55)]">
                  <Chip shift={OPEN_SAT} />
                </div>
              </div>
            )}

            {/* The Closing checklist in the hand */}
            {animate && listHand && (
              <div
                className={cn('pointer-events-none absolute z-10 w-[188px] transition-[left,top,opacity,rotate,scale] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', step === 5 ? '-rotate-3 scale-95 opacity-100' : 'opacity-0')}
                style={{ left: listHand.left - 22, top: listHand.top - 20 }}
              >
                <WorkCard icon={<ListChecks className="h-4 w-4" />} tint="bg-plum-100 text-plum-600" name="Closing checklist" line="11 tasks" lifted />
              </div>
            )}

            {/* The bars at the foot of the week */}
            {animate && (
              <div className="pointer-events-none absolute bottom-[18px]" style={{ left: `calc((100% - ${RAIL}px) / 2 + ${NAMES / 2}px)` }}>
                <Bar on={step === 3} className="bg-ok-700 pr-[18px]">
                  <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
                  <span className="text-[14px] font-semibold">Luis picked up Thursday</span>
                </Bar>
                <Bar on={step === 6} className="pr-[18px]">
                  <ListChecks className="mr-2 h-4 w-4" />
                  <span className="text-[14px] font-semibold">Closing checklist is on Priya’s Friday</span>
                </Bar>
                <Bar on={step === 10 || step === 11}>
                  <span className="mr-2.5 text-[14px] font-semibold">1 shift to publish</span>
                  <PublishButton spot="publish" tap={step === 11} />
                </Bar>
                <Bar on={published} className="bg-ok-700 pr-[18px]">
                  <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
                  <span className="text-[14px] font-semibold">Published. Jordan has it on their phone.</span>
                </Bar>
              </div>
            )}

            {/* Jordan's phone, a moment after Publish */}
            {animate && (
              <div
                className={cn(
                  'pointer-events-none absolute right-2.5 top-3.5 z-20 w-[196px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                  published ? 'translate-y-0 opacity-100 delay-500' : '-translate-y-3 opacity-0',
                )}
              >
                <div className="mb-1.5 flex items-center gap-1.5 pl-1 text-[11.5px] font-semibold text-warm-700">
                  <Face who="jordan" size={16} />
                  Jordan’s phone
                </div>
                <div className="flex gap-2 rounded-[16px] bg-white p-2.5 shadow-[0_24px_48px_-20px_rgba(27,26,25,0.5),0_0_0_1px_rgba(27,26,25,0.08)]">
                  <span className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-warm-950">
                    <LogoMark size={18} fill="#fff" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between text-[12px]">
                      <b className="font-semibold text-warm-950">Fork</b>
                      <span className="text-warm-400">now</span>
                    </span>
                    <span className="block text-[13px] font-semibold text-warm-950">New shift on Saturday</span>
                    <span className="block text-[12px] leading-snug text-warm-600">7a–3p at Main St</span>
                  </span>
                </div>
              </div>
            )}

            <Pointer at={cursor} rest={at('next')} grabbing={grabbing} />
          </div>
        </div>
      </div>
    </div>
  )
}

function TimeOff({ warned }: { warned: boolean }) {
  return (
    <div
      className={cn('flex h-[52px] flex-col justify-center rounded-[9px] border px-2 transition-colors duration-300', warned ? 'border-warn-400 delay-500' : 'border-transparent')}
      style={{ backgroundColor: '#F2F0ED', backgroundImage: DRAFT_HATCH }}
    >
      <span className="text-[12px] font-semibold text-warm-700">Time off</span>
      <span className="text-[11px] text-warm-500">Approved</span>
    </div>
  )
}

function WorkCard({ icon, tint, name, line, lifted, className }: { icon: ReactNode; tint: string; name: string; line: string; lifted?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-xl bg-white p-2',
        lifted ? 'shadow-[0_24px_40px_-18px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.1)]' : 'shadow-[0_0_0_1px_rgba(27,26,25,0.08)]',
        className,
      )}
    >
      <span className={cn('inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', tint)}>{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold text-warm-950">{name}</span>
        <span className="block truncate text-[12px] text-warm-500">{line}</span>
      </span>
    </div>
  )
}
