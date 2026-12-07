'use client'

import { Check, Coffee, Lock, ShieldCheck, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Point } from './played'

/*
 * Jordan's Training, played (2026-12-07: the demos "look cheap and poor quality"; redone on the kit
 * of played.tsx, after TimecardsPreview). The app's You → Training: the courses as one path (done
 * ticked, the one under way with how far it got, the rest locked until the one before is done), the
 * badges they earn, and a policy acknowledged with one button ("Read it, then acknowledge it").
 *   1–2  Continue on Espresso 101 opens its last page, a quick check
 *   3–4  25–30 seconds is picked and is right; Finish course
 *   5    Espresso 101 is done, its badge lights, the ring reads 3 of 4 and the next course opens
 *   6–7  Acknowledge on the allergens policy: Acknowledged · today
 * Courses and policies are Premium, the Library and FAQs Pro (the products page says so). Reduced
 * motion: step 7.
 */

const STEPS = 7
// Delay before each step (step 1 waits startDelay)
const DELAYS = [1300, 1000, 1000, 1300, 1300, 1300, 1100]

type Node = 'done' | 'current' | 'next' | 'locked'
const NODE = {
  done: 'bg-ok-600 text-white',
  current: 'bg-white text-warm-950 ring-2 ring-warm-950',
  next: 'bg-white text-warm-950 ring-2 ring-warm-950',
  locked: 'bg-warm-100 text-warm-400',
}

/** A course badge: lit once earned, grey until then. */
function Badge({ icon: Icon, tint, on, pop }: { icon: typeof Coffee; tint: string; on: boolean; pop?: boolean }) {
  return (
    <span className={cn('inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-500', on ? tint : 'bg-warm-100 text-warm-300', pop && 'wb-pill-in')}>
      <Icon className="h-4 w-4" strokeWidth={2.2} />
    </span>
  )
}

export default function LearningPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })

  const reader = animate && step >= 2 && step <= 4
  const picked = step >= 3
  const right = step >= 4
  const espressoDone = step >= 5
  const acked = step >= 7
  const done = espressoDone ? 3 : 2
  const r = 17
  const c = 2 * Math.PI * r

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('continue'),
    2: nudge(at('continue'), -40, 60),
    3: at('option-b', 0.2, 0.5),
    4: at('finish'),
    5: nudge(at('ack'), -60, -50),
    6: at('ack'),
    7: nudge(at('ack'), 26, 34),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  const courses: { title: string; node: Node; line: string; tone?: 'ok' | 'muted' }[] = [
    { title: 'Food safety basics', node: 'done', line: 'Completed Dec 3 · 6 pages', tone: 'ok' },
    espressoDone
      ? { title: 'Espresso 101', node: 'done', line: 'Completed today · 5 pages', tone: 'ok' }
      : { title: 'Espresso 101', node: 'current', line: '4 of 5 pages · 3 min left' },
    espressoDone ? { title: 'Register and cash', node: 'next', line: '4 pages · about 15 min' } : { title: 'Register and cash', node: 'locked', line: 'After Espresso 101' },
    { title: 'Latte art', node: 'locked', line: 'After Register and cash' },
  ]

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The page's header: the person, and the journey's ring */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <Face who="jordan" size={38} />
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-semibold leading-tight">Training</div>
          <div className="truncate text-[12.5px] text-warm-500">Jordan Lee · New barista · Main St</div>
        </div>
        <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center">
          <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
            <circle cx="20" cy="20" r={r} fill="none" strokeWidth="3.5" className="stroke-warm-100" />
            <circle cx="20" cy="20" r={r} fill="none" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - done / 4)} className="stroke-ok-500 transition-[stroke-dashoffset] duration-700" />
          </svg>
          <span className="text-[12px] font-semibold tabular-nums">
            {done}/4
          </span>
        </span>
      </div>

      {/* Resources' row: one tab for all of it */}
      <div className="flex items-center gap-1.5 border-b border-warm-100 px-5 py-2.5 text-[12.5px]">
        {['Training', 'Policies', 'Library', 'FAQs'].map((t, i) => (
          <span key={t} className={cn('inline-flex h-7 items-center rounded-full px-3 font-medium', i === 0 ? 'bg-warm-950 text-white' : 'text-warm-600')}>
            {t}
          </span>
        ))}
      </div>

      <div key={step === 0 ? 'rest' : 'played'} className={cn(animate && step === 0 && 'pv-fade-in')}>
        {/* The path */}
        <div className="relative px-5 pb-1 pt-3">
          <span aria-hidden="true" className="absolute bottom-6 left-[34px] top-7 w-0.5 rounded-full bg-warm-100" />
          {courses.map((k, i) => (
            <div key={k.title} className="relative flex items-center gap-3 py-2">
              <span className={cn('relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-colors duration-300', NODE[k.node])}>
                {k.node === 'done' ? <Check className="h-4 w-4" strokeWidth={3} /> : k.node === 'locked' ? <Lock className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn('block truncate text-[14px] font-semibold', k.node === 'locked' && 'text-warm-500')}>{k.title}</span>
                <span className={cn('block truncate text-[12.5px]', k.tone === 'ok' ? 'font-medium text-ok-700' : 'text-warm-500')}>{k.line}</span>
                {k.node === 'current' && (
                  <span className="mt-1.5 block h-1.5 w-40 max-w-full overflow-hidden rounded-full bg-warm-100">
                    <span className="block h-full w-4/5 rounded-full bg-warm-950" />
                  </span>
                )}
              </span>
              {i === 0 && <Badge icon={ShieldCheck} tint="bg-ok-100 text-ok-700" on />}
              {i === 1 && (
                <>
                  {!espressoDone && (
                    <span data-wb="continue" className="relative inline-flex h-8 shrink-0 items-center rounded-full bg-warm-950 px-3.5 text-[12.5px] font-semibold text-white">
                      Continue
                      <Press on={animate && step === 1} />
                    </span>
                  )}
                  <Badge icon={Coffee} tint="bg-warn-100 text-warn-700" on={espressoDone} pop={animate && step === 5} />
                </>
              )}
              {i === 2 && (
                <>
                  {espressoDone && <span className="pv-fade-in inline-flex h-8 shrink-0 items-center rounded-full border border-warm-300 px-3.5 text-[12.5px] font-semibold">Start</span>}
                  <Badge icon={Wallet} tint="bg-forest-100 text-forest-700" on={false} />
                </>
              )}
            </div>
          ))}
        </div>

        {/* A policy, acknowledged with one button */}
        <div className="mx-5 mb-4 mt-1 flex items-center gap-3 rounded-2xl border border-warm-200 px-3.5 py-3">
          <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300', acked ? 'bg-ok-100 text-ok-700' : 'bg-warn-100 text-warn-700')}>
            <ShieldCheck className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14px] font-semibold">Allergens and food safety</span>
            <span className="block truncate text-[12.5px] text-warm-500">Policy · version 2 · {acked ? 'read today' : 'read it, then acknowledge it'}</span>
          </span>
          {acked ? (
            <StatusPill tone="ok" className={cn(animate && step === 7 && 'pv-fade-in')}>
              <Check className="mr-1 h-3 w-3" strokeWidth={3} /> Acknowledged
            </StatusPill>
          ) : (
            <span data-wb="ack" className="relative inline-flex h-8 shrink-0 items-center rounded-full bg-warm-950 px-3.5 text-[12.5px] font-semibold text-white">
              Acknowledge
              <Press on={animate && step === 6} />
            </span>
          )}
        </div>
      </div>

      {/* The course reader: Espresso 101's last page, a quick check */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-4 top-[66px] z-20 rounded-2xl bg-white shadow-[0_30px_60px_-24px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.08)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          reader ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
      >
        <div className="flex items-center justify-between border-b border-warm-100 px-4 py-2.5 text-[12px] text-warm-500">
          <span className="font-medium text-warm-700">Espresso 101</span>
          <span>Section 3 · Dialing in</span>
        </div>
        <div className="px-4 pb-4 pt-3">
          <div className="text-[12px] font-medium text-warm-500">Quick check</div>
          <div className="mt-1 text-[16px] font-semibold leading-snug">How long should a double shot pull?</div>
          <div className="mt-3 space-y-1.5">
            {[
              { k: 'A', t: '10 – 15 seconds' },
              { k: 'B', t: '25 – 30 seconds' },
              { k: 'C', t: '45 seconds or more' },
            ].map((o) => {
              const isB = o.k === 'B'
              const state = isB && right ? 'right' : isB && picked ? 'picked' : 'idle'
              return (
                <div
                  key={o.k}
                  data-wb={isB ? 'option-b' : undefined}
                  style={isB && step === 3 ? { transitionDelay: '650ms' } : undefined}
                  className={cn(
                    'relative flex items-center gap-3 rounded-xl border px-3 py-2 text-[13.5px] transition-colors duration-300',
                    state === 'right' ? 'border-ok-500 bg-ok-50 font-semibold text-ok-700' : state === 'picked' ? 'border-warm-950 bg-warm-950 font-semibold text-white' : 'border-warm-200 bg-white',
                    right && !isB && 'opacity-50',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold',
                      state === 'right' ? 'bg-ok-600 text-white' : state === 'picked' ? 'bg-white text-warm-950' : 'bg-warm-100 text-warm-600',
                    )}
                  >
                    {state === 'right' ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : o.k}
                  </span>
                  {o.t}
                  {isB && <Press on={animate && step === 3} />}
                </div>
              )
            })}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className={cn('text-[12.5px] transition-opacity duration-300', right ? 'text-ok-700 opacity-100' : 'opacity-0')}>Right: a double pulls in 25 to 30 seconds.</span>
            <span data-wb="finish" className={cn('relative inline-flex h-8 shrink-0 items-center rounded-full px-3.5 text-[12.5px] font-semibold transition-colors duration-300', right ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400')}>
              Finish course
              <Press on={animate && step === 4} delay={900} />
            </span>
          </div>
        </div>
      </div>

      {/* What just happened */}
      {animate && (
        <div className="pointer-events-none absolute bottom-[86px] left-1/2">
          <Bar on={step === 5} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Espresso 101 done · badge earned</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}
