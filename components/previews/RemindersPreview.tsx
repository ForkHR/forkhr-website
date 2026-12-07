'use client'

import { AlarmClock, CalendarClock, Check, CircleHelp, Coffee, LogOut } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Point } from './played'

/*
 * Operations → Reminders, played (2026-12-07, the owner: the demos "look cheap and poor quality").
 * The rows are Fork's starters as the app's list words them (reminderRules.whenWords / whoWords):
 * "7:00 PM the evening before", "1 hour before a shift starts", "10 min after a shift ends" with "if
 * still clocked in", "25 min into a break" with "if still on break" (sent switched off), and one of the
 * company's own that asks a log's question. Here the company has switched the clock-out reminder to an
 * alarm, which on the phone is a full screen that rings until it is answered; for a clock-out its
 * buttons read "Clock out" and "Still working", and the reminder's History keeps the answer.
 *   1–2  the manager switches Break is almost over on
 *   3–4  10:10 PM: Jordan's phone rings with Time to clock out, and Jordan taps Clock out
 *   5    the row says what happened ("Last run 10:10 PM · Jordan Lee: Clock out"), and the bar too
 * Reduced motion: the list after the run, still.
 */

type Item = { key: string; icon: ReactNode; name: string; when: string; cond?: string; alarm?: boolean; on: boolean }
const ITEMS: Item[] = [
  { key: 'tomorrow', icon: <CalendarClock className="h-4 w-4" />, name: 'Shift tomorrow', when: '7:00 PM the evening before', on: true },
  { key: 'hour', icon: <AlarmClock className="h-4 w-4" />, name: 'Shift in 1 hour', when: '1 hour before a shift starts', on: true },
  { key: 'clockout', icon: <LogOut className="h-4 w-4" />, name: 'Time to clock out', when: '10 min after a shift ends', cond: 'if still clocked in', alarm: true, on: true },
  { key: 'break', icon: <Coffee className="h-4 w-4" />, name: 'Break is almost over', when: '25 min into a break', cond: 'if still on break', on: false },
  { key: 'open', icon: <CircleHelp className="h-4 w-4" />, name: 'Is the shop open?', when: 'Every day at 7:00 AM', cond: 'asks the Opening log', on: true },
]

const STEPS = 5
const DELAYS = [900, 1300, 1600, 1300, 2400]

function Switch({ on, spot, press }: { on: boolean; spot?: string; press?: boolean }) {
  return (
    <span data-wb={spot} className={cn('relative inline-flex h-[22px] w-[38px] shrink-0 items-center rounded-full transition-colors duration-300', on ? 'bg-warm-950' : 'bg-warm-200')}>
      <span className={cn('absolute h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-300', on ? 'translate-x-[18px]' : 'translate-x-[2px]')} />
      {press != null && <Press on={press} delay={600} />}
    </span>
  )
}

export default function RemindersPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })

  const breakOn = step >= 2
  const ringing = step === 3 || step === 4
  const answered = step >= 5

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('switch-break'),
    2: nudge(at('switch-break'), -26, 26),
    3: null,
    4: null,
    5: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <span className="text-[17px] font-semibold">Reminders</span>
        <span className="hidden text-[13px] text-warm-500 @sm:inline">5 reminders</span>
        <span className="ml-auto inline-flex h-8 items-center rounded-full bg-warm-950 px-3.5 text-[13px] font-semibold text-white">New reminder</span>
      </div>

      <div key={step === 0 ? 'fresh' : 'run'} className={cn(animate && step === 0 && 'pv-fade-in')}>
        {ITEMS.map((r) => {
          const on = r.key === 'break' ? breakOn : r.on
          const clockOut = r.key === 'clockout'
          return (
            <div
              key={r.key}
              className={cn(
                'flex items-center gap-3 border-b border-warm-100 px-5 py-3 transition-colors duration-500 last:border-b-0',
                clockOut && answered && 'bg-ok-50/60',
                r.key === 'break' && step === 2 && 'bg-forest-50/50',
              )}
            >
              <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-300', on ? 'bg-warm-100 text-warm-700' : 'bg-warm-50 text-warm-400')}>{r.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className={cn('truncate text-[14px] font-semibold transition-colors duration-300', !on && 'text-warm-500')}>{r.name}</span>
                  {r.alarm && <StatusPill className="h-5 px-1.5 text-[11px]">Alarm</StatusPill>}
                </span>
                <span className="block truncate text-[12.5px] text-warm-500">
                  {clockOut && answered ? (
                    <span key="ran" className="pv-fade-in font-medium text-ok-700">
                      Last run 10:10 PM · Jordan Lee: Clock out
                    </span>
                  ) : (
                    <>
                      {r.when}
                      {r.cond && <span className="text-warm-400"> · {r.cond}</span>}
                    </>
                  )}
                </span>
              </span>
              <Switch on={on} spot={r.key === 'break' ? 'switch-break' : undefined} press={r.key === 'break' ? animate && step === 1 : undefined} />
            </div>
          )
        })}
      </div>

      {/* Jordan's phone at 10:10 PM: the alarm, over Fork, until it is answered */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-3 right-4 z-20 w-[196px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && ringing ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        )}
      >
        <div className="mb-1.5 flex items-center justify-end gap-1.5 pr-1 text-[12px] font-semibold text-warm-700">
          <Face who="jordan" size={18} />
          Jordan’s phone
        </div>
        <div className="rounded-[30px] bg-warm-950 p-[5px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.75)]">
          <div className="relative overflow-hidden rounded-[25px] bg-[#1C1B1A] px-4 pb-3.5 pt-3.5 text-white">
            <div className="flex items-center justify-center gap-2">
              <span className={cn('relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/12', step === 3 && 'pv-live text-white/50')}>
                <AlarmClock className="h-4 w-4 text-white" />
              </span>
              <span className="text-[26px] font-semibold leading-none tabular-nums">10:10</span>
            </div>
            <div className="mt-3 text-center text-[15px] font-semibold">Time to clock out</div>
            <div className="mt-1 text-center text-[12px] leading-snug text-white/70">Your shift at Main St ended at 10:00 PM and you are still clocked in.</div>
            <div className="mt-3.5 space-y-1.5">
              <span className="relative block rounded-full bg-white py-2 text-center text-[13px] font-semibold text-warm-950">
                Clock out
                <Press on={animate && step === 4} delay={200} />
              </span>
              <span className="block rounded-full bg-white/12 py-2 text-center text-[13px] font-semibold">Still working</span>
            </div>
            {/* Answered */}
            <div className={cn('absolute inset-0 flex flex-col items-center justify-center bg-[#1C1B1A] transition-opacity duration-300', step === 4 ? 'opacity-100 delay-700' : 'opacity-0')}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ok-600">
                <Check className="h-5 w-5 text-white" strokeWidth={3} />
              </span>
              <span className="mt-3 text-[15px] font-semibold">Clocked out</span>
              <span className="text-[12px] text-white/70">10:10 PM · Main St</span>
            </div>
          </div>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-4 left-1/2">
          <Bar on={step === 2} className="pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[13.5px] font-semibold">Switched on · Break is almost over</span>
          </Bar>
          <Bar on={answered} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[13.5px] font-semibold">Jordan clocked out from the alarm</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}
