'use client'

import { useEffect, useState } from 'react'
import { Check, ListChecks, MessageCircle, Pin, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Face, Pointer, Press, StatusPill, nudge, usePlayed, type Person, type Point } from './played'

/*
 * The Feed at Main St, played (2026-12-07: the demos "look cheap and poor quality"; redone on the
 * kit of played.tsx, after TimecardsPreview). Dana Kim, the owner, is looking at the Feed:
 *   0    a pinned update from Ana with Require confirmation on (11 of 14 confirmed) and a closing
 *        checklist card on it, then Maya's recognition of Luis with its badge
 *   1–2  on Jordan's phone the update shows its Confirm button; Jordan taps it: Confirmed
 *   3    Jordan's face joins the confirmations on the web: 12 of 14
 *   4–5  Dana reacts to the recognition with 🎉 (9, then 10, ringed as Dana's own)
 *   6–7  Dana comments, "Thank you, Luis! 🙌", and it lands under the recognition
 * The app's words: Require confirmation, the phone's Confirm / Confirmed (PostReactions.jsx), a
 * recognition's badge; a post carries a record's card (a checklist here). Reduced motion: step 7.
 */

const CONFIRMED: Person[] = ['maya', 'luis', 'priya', 'rosa', 'sam']
const COMMENT = 'Thank you, Luis! 🙌'

const STEPS = 7
// Delay before each step (step 1 waits startDelay)
const DELAYS = [1600, 1100, 1300, 1300, 900, 1200, 2000]

/** Words typed a letter at a time while `on`; whole once done. */
function useTyped(text: string, on: boolean, done: boolean, perChar = 55) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!on) {
      setN(0)
      return
    }
    setN(0)
    const t = setInterval(() => setN((k) => (k >= text.length ? k : k + 1)), perChar)
    return () => clearInterval(t)
  }, [on, text, perChar])
  return done ? text : on ? text.slice(0, n) : ''
}

export default function FeedPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })

  const phoneOn = animate && (step === 1 || step === 2)
  const jordanConfirmed = step >= 3
  const confirmed = jordanConfirmed ? 12 : 11
  const cheered = step >= 5
  const typing = step === 6
  const posted = step >= 7
  const typed = useTyped(COMMENT, animate && typing, posted)

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: nudge(at('cheer'), 40, 30),
    4: at('cheer'),
    5: at('cheer'),
    6: at('comment-box', 0.92, 0.5),
    7: nudge(at('comment-box', 0.92, 0.5), 20, 34),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative bg-[#FCFBFA] text-warm-950', className)}>
      {/* The Feed's own header */}
      <div className="flex items-center gap-2 border-b border-warm-100 bg-white px-5 py-3">
        <span className="mr-1 text-[17px] font-semibold">Feed</span>
        {['All', 'Updates', 'Recognitions', 'Celebrations'].map((t, i) => (
          <span
            key={t}
            className={cn(
              'inline-flex h-7 items-center rounded-full px-2.5 text-[12.5px] font-medium',
              i === 0 ? 'bg-warm-950 text-white' : 'border border-warm-200 bg-white text-warm-600',
              i === 3 && 'hidden @md:inline-flex',
              i === 2 && 'hidden @sm:inline-flex',
            )}
          >
            {t}
          </span>
        ))}
        <span className="ml-auto hidden text-[12.5px] text-warm-500 @lg:block">Main St</span>
      </div>

      <div key={step === 0 ? 'rest' : 'played'} className={cn('space-y-3 p-4', animate && step === 0 && 'pv-fade-in')}>
        {/* The pinned update, with confirmations */}
        <article className="rounded-2xl border border-warm-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <Face who="ana" size={36} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold">Ana Ruiz</div>
              <div className="truncate text-[12px] text-warm-500">Manager · Main St · 9:12 AM</div>
            </div>
            <StatusPill tone="warn">
              <Pin className="mr-1 h-3 w-3" /> Pinned
            </StatusPill>
          </div>
          <h4 className="mt-3 text-[15px] font-semibold leading-snug">New closing checklist starts Monday</h4>
          <p className="mt-1 text-[13px] leading-relaxed text-warm-600">The float count moves to the end, and every close takes a photo of the line. Read it before your next close.</p>

          {/* The record the update carries */}
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-warm-200 bg-[#FCFBFA] px-3 py-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-600">
              <ListChecks className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">Closing checklist</span>
              <span className="block truncate text-[12px] text-warm-500">Checklist · 11 tasks</span>
            </span>
            <span className="hidden h-7 items-center rounded-full border border-warm-200 bg-white px-3 text-[12px] font-medium @sm:inline-flex">Open checklist</span>
          </div>

          <div className="mt-3 flex items-center gap-2.5 border-t border-warm-100 pt-3">
            <span className="flex -space-x-1.5">
              {CONFIRMED.map((p) => (
                <Face key={p} who={p} size={22} ring />
              ))}
              <span className={cn('transition-[opacity,scale] duration-500', jordanConfirmed ? 'scale-100 opacity-100' : 'scale-50 opacity-0')}>
                <Face who="jordan" size={22} ring className="ring-ok-100" />
              </span>
            </span>
            <span className="text-[12.5px] text-warm-600">
              <b key={confirmed} className={cn('font-semibold text-warm-950 tabular-nums', animate && step === 3 && 'pv-fade-in')}>
                {confirmed}
              </b>{' '}
              of 14 confirmed
            </span>
            <span className="ml-auto hidden items-center gap-1 text-[12.5px] text-warm-500 @sm:inline-flex">
              <MessageCircle className="h-3.5 w-3.5" /> 4
            </span>
          </div>
        </article>

        {/* A recognition */}
        <article className="rounded-2xl border border-warm-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <Face who="maya" size={36} />
            <div className="min-w-0 flex-1 text-[13.5px] leading-snug">
              <span className="font-semibold">Maya Chen</span> <span className="text-warm-500">recognized</span> <span className="font-semibold">Luis Romero</span>
              <div className="truncate text-[12px] text-warm-500">Yesterday · Main St</div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-50 py-1 pl-1 pr-2.5 text-[12px] font-semibold text-forest-700">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-forest-100">
                <Star className="h-3 w-3 fill-current" />
              </span>
              Team player
            </span>
          </div>
          <p className="mt-2.5 text-[13px] leading-relaxed text-warm-600">Stayed to help unload the dairy order and still closed on time.</p>
          <div className="mt-3 flex items-center gap-2">
            <span
              data-wb="cheer"
              className={cn(
                'relative inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-[12.5px] font-semibold tabular-nums transition-colors duration-300',
                cheered ? 'border-forest-400 bg-forest-50 text-forest-700' : 'border-warm-200 bg-white text-warm-700',
              )}
            >
              🎉 <span key={cheered ? 'a' : 'b'} className={cn(animate && step === 5 && 'pv-fade-in')}>{cheered ? 10 : 9}</span>
              <Press on={animate && step === 5} delay={0} />
            </span>
            <span className="inline-flex h-7 items-center gap-1 rounded-full border border-warm-200 bg-white px-2.5 text-[12.5px] font-semibold text-warm-700">❤️ 5</span>
            <span className="ml-auto inline-flex items-center gap-1 text-[12.5px] text-warm-500">
              <MessageCircle className="h-3.5 w-3.5" /> {posted ? 3 : 2}
            </span>
          </div>

          {/* Dana's comment: typed, then posted */}
          <div className="mt-3 flex items-center gap-2.5 border-t border-warm-100 pt-3">
            <Face who="kim" size={28} />
            {posted ? (
              <div key="posted" className={cn('flex h-[46px] min-w-0 flex-1 flex-col justify-center rounded-2xl bg-warm-100 px-3.5', animate && step === 7 && 'pv-msg-in')}>
                <span className="block text-[12px] font-semibold">Dana Kim <span className="font-normal text-warm-500">· now</span></span>
                <span className="block truncate text-[13px] text-warm-800">{COMMENT}</span>
              </div>
            ) : (
              <div data-wb="comment-box" className="flex h-[46px] min-w-0 flex-1 items-center rounded-2xl border border-warm-200 bg-white px-3.5 text-[13px]">
                {typed ? (
                  <span className="truncate text-warm-950">
                    {typed}
                    <span className="pv-caret" />
                  </span>
                ) : (
                  <span className="text-warm-400">Write a comment…</span>
                )}
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Jordan's phone: the update, and its Confirm */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-4 right-4 z-20 w-[214px] rounded-[30px] bg-warm-950 p-[6px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          phoneOn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-[25px] bg-white">
          <div className="flex items-center justify-between px-4 pb-1 pt-2.5 text-[11.5px] font-semibold">
            <span>9:41</span>
            <span className="h-[14px] w-[46px] rounded-full bg-warm-950" />
            <span className="flex items-center gap-1.5 text-[11px] text-warm-500">
              <Face who="jordan" size={16} /> Jordan
            </span>
          </div>
          <div className="px-3 pb-3 pt-1.5">
            <div className="flex items-center gap-2">
              <Face who="ana" size={26} />
              <span className="min-w-0 text-[12px] leading-tight">
                <b className="block font-semibold">Ana Ruiz</b>
                <span className="text-warm-500">Manager · 9:12 AM</span>
              </span>
            </div>
            <div className="mt-2 text-[13px] font-semibold leading-snug">New closing checklist starts Monday</div>
            <div className="mt-1 text-[12px] leading-snug text-warm-600">The float count moves to the end, and every close takes a photo of the line.</div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[11.5px] text-warm-500">👍 6 · 💬 4</span>
              <span
                className={cn(
                  'relative inline-flex h-7 items-center gap-1 rounded-full px-3 text-[12px] font-bold transition-colors duration-300',
                  step >= 2 ? 'bg-ok-50 text-ok-700' : 'bg-bad-50 text-bad-600',
                )}
              >
                {step >= 2 && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                {step >= 2 ? 'Confirmed' : 'Confirm'}
                <Press on={animate && step === 2} delay={0} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <Pointer at={cursor} />
    </div>
  )
}
