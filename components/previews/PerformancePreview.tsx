'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Point, type Tone } from './played'

/*
 * Jordan's 90-day review being written, played (2026-12-07, the owner: the demos "look cheap and
 * poor quality"). As in the app (frontend CLAUDE.md, "Writing a review is the questions with the
 * others' answers on the scale, and the record beside them"): each question is a scale of five
 * steps, Jordan's own answer sits on the step Jordan picked as their face, and the record Fork keeps
 * from the schedule and the clock stands beside the questions (nobody types it). A raise proposed on
 * the review goes to the owner to approve and lands on the pay rate.
 *   1–4  the manager rates Reliability and Teamwork, each a step of the scale
 *   5–6  proposes a raise: $17.00 → $18.25 an hour
 *   7–8  Submit: the review waits on Dana Kim (the owner) for the raise
 *   9    Dana approves; the raise is on Jordan's pay rate from Dec 28
 */

const WORDS = ['Below', 'Getting there', 'Meets', 'Exceeds', 'Outstanding']

type Q = { key: string; text: string; self: number; mine: number; setAt?: number }
const QUESTIONS: Q[] = [
  { key: 'job', text: 'Knows the job', self: 4, mine: 4 },
  { key: 'rel', text: 'Reliability', self: 5, mine: 5, setAt: 2 },
  { key: 'team', text: 'Teamwork', self: 3, mine: 4, setAt: 4 },
  { key: 'guest', text: 'Guest care', self: 4, mine: 5 },
]

const RECORD = [
  { label: 'Shifts worked', value: '58 of 60' },
  { label: 'On time', value: '97%' },
  { label: 'Great shifts', value: '4' },
  { label: 'Covered for others', value: '3' },
  { label: 'Shift work done', value: '94%' },
  { label: 'Courses', value: '3 of 3' },
  { label: 'Recognitions', value: '3' },
]

const STEPS = 9
const DELAYS = [1300, 800, 1000, 800, 1000, 900, 1100, 900, 1500]

export default function PerformancePreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })

  const answered = (q: Q) => (q.setAt == null ? true : step >= q.setAt)
  const raiseOn = step >= 6
  const submitted = step >= 8
  const approved = step >= 9
  const status: { tone: Tone; words: string } = approved
    ? { tone: 'ok', words: 'Raise approved' }
    : submitted
      ? { tone: 'warn', words: 'Raise to approve' }
      : { tone: 'brand', words: 'In progress' }
  const done = QUESTIONS.filter(answered).length

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('step-rel-5'),
    2: at('step-rel-5'),
    3: at('step-team-4'),
    4: at('step-team-4'),
    5: at('raise-switch'),
    6: at('raise-switch'),
    7: at('submit'),
    8: nudge(at('submit'), -60, 44),
    9: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The review's head */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <Face who="jordan" size={38} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold">Jordan Lee · 90-day review</span>
          <span className="block truncate text-[12.5px] text-warm-500">New barista · Main St · due Dec 28</span>
        </span>
        <StatusPill tone={status.tone}>{status.words}</StatusPill>
      </div>

      <div key={step === 0 ? 'fresh' : 'on'} className={cn('grid grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_178px]', animate && step === 0 && 'pv-fade-in')}>
        <div className="min-w-0">
          {/* Narrow: the record as three figures over the questions */}
          <div className="grid grid-cols-3 border-b border-warm-100 bg-[#FCFBFA] @lg:hidden">
            {[RECORD[0], RECORD[1], RECORD[4]].map((r, i) => (
              <div key={r.label} className={cn('px-4 py-2.5', i > 0 && 'border-l border-warm-100')}>
                <div className="truncate text-[12px] text-warm-500">{r.label}</div>
                <div className="text-[14px] font-semibold tabular-nums">{r.value}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[12px] text-warm-500">
            <span>Your review · {done} of 4 answered</span>
            <span className="flex items-center gap-1.5">
              <Face who="jordan" size={16} /> Jordan’s answer
            </span>
          </div>

          {QUESTIONS.map((q) => {
            const on = answered(q)
            return (
              <div key={q.key} className="flex items-center gap-3 border-b border-warm-100 px-5 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-medium">{q.text}</span>
                  <span className={cn('block h-[17px] truncate text-[12px] transition-colors duration-300', on ? 'text-warm-500' : 'text-transparent')}>{WORDS[q.mine - 1]}</span>
                </span>
                <span className="flex shrink-0 gap-1">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const picked = on && n === q.mine
                    return (
                      <span
                        key={n}
                        data-wb={`step-${q.key}-${n}`}
                        className={cn(
                          'relative inline-flex h-[30px] w-[30px] items-center justify-center rounded-lg text-[12.5px] font-semibold tabular-nums transition-colors duration-200',
                          picked ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-500',
                        )}
                      >
                        {n}
                        {n === q.self && (
                          <span className="absolute -right-1.5 -top-1.5">
                            <Face who="jordan" size={16} ring />
                          </span>
                        )}
                        <Press on={animate && q.setAt === step && n === q.mine} delay={0} />
                      </span>
                    )
                  })}
                </span>
              </div>
            )
          })}

          {/* A raise, proposed on the review */}
          <div className="px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="flex-1 text-[13.5px] font-medium">Propose a raise</span>
              <span data-wb="raise-switch" className={cn('relative inline-flex h-[22px] w-[38px] items-center rounded-full p-[3px] transition-colors duration-200', raiseOn ? 'bg-warm-950' : 'bg-warm-200')}>
                <span className={cn('h-4 w-4 rounded-full bg-white shadow transition-transform duration-200', raiseOn && 'translate-x-4')} />
                <Press on={animate && step === 6} delay={0} />
              </span>
            </div>
            {/* The pay line keeps its room, so the screen never changes height */}
            <div className={cn('mt-2 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ring-1 transition-colors duration-300', raiseOn ? 'bg-[#FCFBFA] ring-warm-100' : 'bg-transparent ring-warm-100/60')}>
              <span className="text-[14px] font-semibold tabular-nums">
                $17.00
                {raiseOn && (
                  <span className="pv-fade-in">
                    {' '}
                    <span className="font-normal text-warm-400">→</span> $18.25
                  </span>
                )}
                <span className="text-[12px] font-medium text-warm-500"> an hour</span>
              </span>
              {approved ? (
                <StatusPill tone="ok" className="pv-fade-in">
                  <Check className="mr-1 h-3 w-3" strokeWidth={3} />
                  From Dec 28
                </StatusPill>
              ) : (
                <span className="text-[12.5px] text-warm-500">{raiseOn ? '+7.4%' : 'Pay now'}</span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-warm-100 px-5 py-3">
            <span className="text-[12.5px] text-warm-500">
              Overall <b className="font-semibold text-warm-950">4.5</b> · Exceeds
            </span>
            <span data-wb="submit" className={cn('relative inline-flex h-9 items-center rounded-full px-4 text-[13.5px] font-semibold transition-colors duration-300', submitted ? 'bg-warm-100 text-warm-500' : 'bg-warm-950 text-white')}>
              {submitted ? 'Submitted' : 'Submit review'}
              <Press on={animate && step === 7} />
            </span>
          </div>
        </div>

        {/* Wide: the whole record beside the questions */}
        <aside className="hidden border-l border-warm-100 bg-[#FCFBFA] px-4 py-3 @lg:block">
          <div className="text-[13.5px] font-semibold">The record</div>
          <div className="text-[12px] leading-snug text-warm-500">Sep 29 – Dec 27 · from the schedule and the clock</div>
          <div className="mt-2">
            {RECORD.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-2 border-b border-warm-100 py-[7px] last:border-b-0">
                <span className="truncate text-[12.5px] text-warm-600">{r.label}</span>
                <span className="text-[13px] font-semibold tabular-nums">{r.value}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2 @lg:left-[calc(50%-89px)]">
          <Bar on={step === 8} className="pr-[18px]">
            <Face who="kim" size={22} className="mr-2" />
            <span className="text-[14px] font-semibold">Sent to Dana Kim to approve the raise</span>
          </Bar>
          <Bar on={approved} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Dana approved · $18.25 an hour from Dec 28</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}
