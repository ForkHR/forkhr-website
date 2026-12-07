'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUp, CalendarPlus, Check, SquarePen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SauceMark } from './sauceBits'
import { Face, Pointer, Press, StatusPill, nudge, usePlayed, type Point } from './played'

/*
 * Sauce, the AI assistant, answering Ana (a manager) from the company's own content, played
 * (2026-12-07: the demos "look cheap and poor quality"; redone on the kit of played.tsx, after
 * TimecardsPreview). Sauce answers from what the company published and what the asker may open, and
 * prepares a card for anything it would change, which only the person's own button carries out.
 *   0    an FAQ and a policy question already answered (the FAQs, the Employee handbook)
 *   1–3  "Who's off on Friday?" is typed and sent; Sauce answers from the schedule
 *   4–6  "Add a closing shift for Priya on Friday, 3 to 10" is sent; Sauce prepares the New shift card
 *   7–8  Create shift: "Created as a draft on Friday's schedule." (the card's own words, sauceBits)
 * Reduced motion: step 8.
 */

const Q2 = 'Who’s off on Friday?'
const Q3 = 'Add a closing shift for Priya on Friday, 3 to 10'

const STEPS = 8
// Delay before each step (step 1 waits startDelay)
const DELAYS = [1700, 900, 1500, 2000, 1300, 1500, 1400, 1300]

/** Words typed a letter at a time while `on`. */
function useTyped(text: string, on: boolean, perChar = 38) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!on) {
      setN(0)
      return
    }
    const t = setInterval(() => setN((k) => (k >= text.length ? k : k + 1)), perChar)
    return () => clearInterval(t)
  }, [on, text, perChar])
  return on ? text.slice(0, n) : ''
}

function Me({ children, fresh }: { children: string; fresh?: boolean }) {
  return (
    <div className={cn('flex justify-end', fresh && 'pv-msg-in')}>
      <div className="max-w-[78%] rounded-[18px] rounded-br-md bg-warm-950 px-3.5 py-2 text-[13.5px] leading-snug text-white">{children}</div>
    </div>
  )
}

function Sauce({ children, fresh, wide }: { children: ReactNode; fresh?: boolean; wide?: boolean }) {
  return (
    <div className={cn('flex items-end gap-2', fresh && 'pv-msg-in')}>
      <SauceMark size={26} title={null} />
      <div className={cn('rounded-[18px] rounded-bl-md bg-warm-100 px-3.5 py-2 text-[13.5px] leading-snug text-warm-900', wide ? 'w-[84%]' : 'max-w-[84%]')}>{children}</div>
    </div>
  )
}

export default function AiPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const typing2 = step === 1
  const typing3 = step === 4
  const typed = useTyped(typing2 ? Q2 : Q3, animate && (typing2 || typing3))
  const draft = typing2 || typing3 ? typed : ''

  const sent2 = step >= 2
  const answered2 = step >= 3
  const sent3 = step >= 5
  const card = step >= 6
  const created = step >= 8
  const thinking = (step === 2 && !answered2) || step === 5

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('send'),
    2: at('send'),
    3: nudge(at('send'), -26, 6),
    4: at('send'),
    5: at('send'),
    6: at('create'),
    7: at('create'),
    8: nudge(at('create'), 24, 36),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative flex flex-col text-warm-950', className)}>
      {/* The panel's head */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3">
        <SauceMark size={32} title={null} />
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-tight">Sauce</span>
          <span className="block truncate text-[12.5px] text-warm-500">Answers from your handbook, FAQs, courses and schedule</span>
        </span>
        <SquarePen className="h-4 w-4 shrink-0 text-warm-500" />
      </div>

      {/* The conversation: newest at the foot, older lines moving up and out */}
      <div key={step === 0 ? 'rest' : 'played'} className={cn('flex h-[372px] flex-col justify-end gap-2.5 overflow-hidden px-5 pb-3 pt-4', animate && step === 0 && 'pv-fade-in')}>
        <Me>How do we log the walk-in temperature?</Me>
        <Sauce>
          Twice a day in the <b className="font-semibold">Fridge temps</b> logbook, at opening and closing. Your FAQs say to tell the manager if it reads over 41 °F.
        </Sauce>
        <Me>Can a barista swap a shift without asking?</Me>
        <Sauce>
          Not on their own. Your <b className="font-semibold">Employee handbook</b> says a swap goes through the shift pool, and a manager approves the trade.
        </Sauce>

        {sent2 && <Me fresh={animate && step === 2}>{Q2}</Me>}
        {answered2 && (
          <Sauce fresh={animate && step === 3}>
            <b className="font-semibold">Rosa</b> is off Friday (time off approved). Friday’s close at Main St still has nobody: <b className="font-semibold">3 – 10 PM</b>.
          </Sauce>
        )}

        {sent3 && <Me fresh={animate && step === 5}>{Q3}</Me>}
        {card && (
          <Sauce fresh={animate && step === 6} wide>
            Here’s the shift. It stays a draft until you publish the week.
            {/* The card Sauce prepares: nothing happens until its own button is pressed */}
            <span className="mt-2.5 block rounded-2xl border border-warm-200 bg-white p-3 text-warm-950">
              <span className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-warm-100">
                  <CalendarPlus className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">New shift</span>
                <StatusPill tone={created ? 'ok' : 'neutral'}>{created ? 'Created' : 'Ready'}</StatusPill>
              </span>
              <span className="mt-2.5 flex items-center gap-2.5">
                <Face who="priya" size={30} />
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px] font-semibold">Priya Nair</span>
                  <span className="block truncate text-[12px] text-warm-500">Barista · Main St</span>
                </span>
              </span>
              <span className="mt-2 block divide-y divide-warm-100 border-t border-warm-100 text-[12.5px]">
                <span className="flex gap-3 py-1.5">
                  <span className="w-12 shrink-0 text-warm-500">When</span>
                  <span className="font-medium">Fri, Dec 11 · 3:00 – 10:00 PM</span>
                </span>
                <span className="flex gap-3 py-1.5">
                  <span className="w-12 shrink-0 text-warm-500">Where</span>
                  <span className="font-medium">Main St</span>
                </span>
              </span>
              {created ? (
                <span className={cn('mt-1.5 flex items-center gap-2 rounded-xl bg-ok-50 px-3 py-2 text-[12.5px] text-ok-700', animate && step === 8 && 'pv-fade-in')}>
                  <span className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-ok-600 text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  Created as a draft on Friday’s schedule.
                </span>
              ) : (
                <span className="mt-1.5 flex justify-end gap-2">
                  <span className="inline-flex h-8 items-center rounded-full border border-warm-300 px-3.5 text-[12.5px] font-medium">Not now</span>
                  <span data-wb="create" className="relative inline-flex h-8 items-center rounded-full bg-warm-950 px-3.5 text-[12.5px] font-medium text-white">
                    Create shift
                    <Press on={animate && step === 7} />
                  </span>
                </span>
              )}
            </span>
          </Sauce>
        )}

        {thinking && (
          <div className="flex items-end gap-2">
            <SauceMark size={26} title={null} />
            <span className="inline-flex h-9 items-center gap-1 rounded-[18px] rounded-bl-md bg-warm-100 px-3.5">
              <span className="pv-typing inline-flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-warm-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-warm-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-warm-400" />
              </span>
            </span>
          </div>
        )}
      </div>

      {/* The composer: the person, what is typed, Send */}
      <div className="flex items-center gap-2.5 border-t border-warm-100 px-5 py-3">
        <Face who="ana" size={30} />
        <div className="flex h-10 min-w-0 flex-1 items-center rounded-full border border-warm-200 bg-white pl-4 pr-1 text-[13.5px]">
          <span className="min-w-0 flex-1 truncate">
            {draft ? (
              <span className="text-warm-950">
                {draft}
                <span className="pv-caret" />
              </span>
            ) : (
              <span className="text-warm-400">Ask Sauce anything</span>
            )}
          </span>
          <span
            data-wb="send"
            className={cn('relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200', draft ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400')}
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2.4} />
            <Press on={animate && (step === 2 || step === 5)} delay={0} />
          </span>
        </div>
      </div>

      <Pointer at={cursor} />
    </div>
  )
}
