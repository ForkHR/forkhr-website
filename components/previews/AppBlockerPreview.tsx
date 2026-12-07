'use client'

import { Coffee, LockOpen, ShieldBan, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Person, type Point, type Tone } from './played'

/*
 * Operations → App blocker, played (2026-12-07, the owner: the demos "look cheap and poor quality").
 * The People list as the app has it: who is covered, their phone as the table words it
 * (appBlockerRules.deviceWords: "Android · On since Nov 2", "Turned off · Nov 14"), where each stands
 * right now (nowWords: "Blocked until 10:00 PM", "On break until 6:40 PM", "Unlocked · 4 min left",
 * and the controller's "At work, not blocked") and the attempts today. An iPhone never names the app
 * that was opened (it is kept as "A blocked app"), so the attempt played here is on an Android phone.
 *   1    6:12 PM, Jordan opens Instagram on shift: the block screen, with the company's name and when
 *        it opens again, "Unlock for 5 minutes" and "Open Fork"
 *   2    the attempt lands: Jordan's count for today goes from 2 to 3
 *   3–4  the manager clicks Jordan: Activity, narrowed to Jordan, newest first
 *   5    back to People
 * Reduced motion: the People list after the attempt, still.
 */

type Row = { id: string; who: Person; name: string; phone: string; phoneOff?: boolean; now: string; tone: Tone; today: number }
const PEOPLE: Row[] = [
  { id: 'jordan', who: 'jordan', name: 'Jordan Lee', phone: 'Android · On since Nov 2', now: 'Blocked until 10 PM', tone: 'brand', today: 2 },
  { id: 'maya', who: 'maya', name: 'Maya Chen', phone: 'iPhone · On since Nov 3', now: 'On break until 6:40', tone: 'neutral', today: 0 },
  { id: 'luis', who: 'luis', name: 'Luis Romero', phone: 'Android · On since Nov 4', now: 'Unlocked · 4 min left', tone: 'warn', today: 1 },
  { id: 'priya', who: 'priya', name: 'Priya Nair', phone: 'Turned off · Nov 14', phoneOff: true, now: 'At work, not blocked', tone: 'bad', today: 0 },
]

/** Jordan's day, as the Activity lists it once narrowed to Jordan. */
const JORDAN_DAY: { at: string; icon: ReactNode; what: string; app?: string; tint: string }[] = [
  { at: '6:12 PM', icon: <ShieldBan className="h-4 w-4" />, what: 'Blocked', app: 'Instagram', tint: 'bg-forest-100 text-forest-700' },
  { at: '5:40 PM', icon: <Coffee className="h-4 w-4" />, what: 'On break', app: '30 min', tint: 'bg-warm-100 text-warm-600' },
  { at: '4:58 PM', icon: <ShieldBan className="h-4 w-4" />, what: 'Blocked', app: 'TikTok', tint: 'bg-forest-100 text-forest-700' },
  { at: '3:21 PM', icon: <ShieldBan className="h-4 w-4" />, what: 'Blocked', app: 'Instagram', tint: 'bg-forest-100 text-forest-700' },
]

const STEPS = 5
const DELAYS = [600, 2600, 1100, 800, 2200]

export default function AppBlockerPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 1800, finalStep: 2 })

  const blockScreen = animate && step === 1
  const landed = step >= 2
  const activity = step === 4
  const fresh = step === 0

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: at('row-jordan', 0.3, 0.5),
    4: at('tab-people'),
    5: nudge(at('tab-people'), 40, 50),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3">
        <span className="text-[17px] font-semibold">App blocker</span>
        <span className="inline-flex h-8 items-center rounded-full bg-warm-100 p-0.5 text-[13px] text-warm-600">
          <span data-wb="tab-people" className={cn('relative inline-flex h-7 items-center rounded-full px-3 transition-colors duration-300', !activity ? 'bg-white font-semibold text-warm-950 shadow-[0_1px_2px_rgba(27,26,25,0.12)]' : '')}>
            People
            <Press on={animate && step === 4} delay={1500} />
          </span>
          <span className={cn('inline-flex h-7 items-center rounded-full px-3 transition-colors duration-300', activity ? 'bg-white font-semibold text-warm-950 shadow-[0_1px_2px_rgba(27,26,25,0.12)]' : '')}>Activity</span>
        </span>
        <span className="ml-auto hidden items-center gap-1.5 text-[12.5px] font-medium text-warm-600 @md:inline-flex">
          <span className="pv-live inline-block h-2 w-2 rounded-full bg-ok-500 text-ok-500" />4 at work
        </span>
      </div>

      <div className="relative">
        {/* People */}
        <div key={fresh ? 'fresh' : 'run'} className={cn('transition-opacity duration-300', activity ? 'opacity-0' : 'opacity-100', animate && fresh && 'pv-fade-in')}>
          <div className="grid grid-cols-[minmax(0,1fr)_52px] items-center gap-x-3 border-b border-warm-100 px-5 py-2 text-[12px] text-warm-500 @md:grid-cols-[minmax(0,1fr)_152px_52px]">
            <span>Person</span>
            <span className="hidden @md:block">Right now</span>
            <span className="text-right">Today</span>
          </div>
          {PEOPLE.map((p) => {
            const isJordan = p.id === 'jordan'
            const today = isJordan && landed ? p.today + 1 : p.today
            return (
              <div
                key={p.id}
                data-wb={`row-${p.id}`}
                className={cn(
                  'relative grid grid-cols-[minmax(0,1fr)_52px] items-center gap-x-3 border-b border-warm-100 px-5 py-3 transition-colors duration-500 last:border-b-0 @md:grid-cols-[minmax(0,1fr)_152px_52px]',
                  animate && isJordan && step === 2 && 'bg-forest-50/70',
                  animate && isJordan && step === 3 && 'bg-warm-100/70',
                )}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Face who={p.who} size={34} />
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-semibold">{p.name}</span>
                    <span className={cn('block truncate text-[12.5px]', p.phoneOff ? 'font-medium text-[#B91C1C]' : 'text-warm-500')}>{p.phone}</span>
                  </span>
                </span>
                <StatusPill tone={p.tone} className="hidden @md:inline-flex">
                  {p.now}
                </StatusPill>
                <span className={cn('text-right text-[15px] font-semibold tabular-nums transition-colors duration-300', today ? (isJordan && landed ? 'text-forest-600' : 'text-warm-950') : 'text-warm-300')}>
                  <span key={today} className={cn('inline-block', animate && isJordan && step === 2 && 'wb-land')}>
                    {today || '—'}
                  </span>
                </span>
                {isJordan && <Press on={animate && step === 3} delay={750} />}
              </div>
            )
          })}
        </div>

        {/* Activity, narrowed to Jordan */}
        <div className={cn('absolute inset-0 bg-white transition-opacity duration-300', activity ? 'opacity-100' : 'pointer-events-none opacity-0')}>
          <div className="flex items-center gap-2 border-b border-warm-100 px-5 py-2">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-warm-950 pl-1 pr-2.5 text-[12.5px] font-semibold text-white">
              <Face who="jordan" size={22} />
              Jordan Lee
              <X className="h-3.5 w-3.5 text-white/70" />
            </span>
            <span className="text-[12.5px] text-warm-500">Today · 3 blocked</span>
          </div>
          {JORDAN_DAY.map((e, i) => (
            <div key={e.at} className={cn('flex items-center gap-3 border-b border-warm-100 px-5 py-3 last:border-b-0', i === 0 && activity && 'bg-forest-50/50')}>
              <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]', e.tint)}>{e.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-semibold">
                  {e.what}
                  {e.app && <span className="font-normal text-warm-600"> · {e.app}</span>}
                </span>
                <span className="block truncate text-[12.5px] text-warm-500">Main St · Android</span>
              </span>
              <span className="shrink-0 text-[12.5px] tabular-nums text-warm-500">{e.at}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Jordan's phone at 6:12 PM: Instagram, opened on shift */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-3 right-4 z-20 w-[200px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          blockScreen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        )}
      >
        <div className="mb-1.5 flex items-center justify-end gap-1.5 pr-1 text-[12px] font-semibold text-warm-700">
          <Face who="jordan" size={18} />
          Jordan’s phone
        </div>
        <div className="rounded-[30px] bg-warm-950 p-[5px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.75)]">
          <div className="rounded-[25px] bg-white px-4 pb-4 pt-4 text-center">
            <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest-100 text-forest-700">
              <ShieldBan className="h-5 w-5" />
            </span>
            <div className="mt-2.5 text-[15px] font-semibold">Instagram is blocked</div>
            <div className="mt-1 text-[12px] leading-snug text-warm-600">Juniper Coffee blocks it during your shift. It opens again at 10:00 PM.</div>
            <div className="mt-3.5 space-y-1.5">
              <span className="flex items-center justify-center gap-1.5 rounded-full border border-warm-200 py-2 text-[12.5px] font-semibold">
                <LockOpen className="h-3.5 w-3.5" /> Unlock for 5 minutes
              </span>
              <span className="block rounded-full bg-warm-950 py-2 text-[12.5px] font-semibold text-white">Open Fork</span>
            </div>
          </div>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-4 left-1/2">
          <Bar on={step === 2} className="pr-[18px]">
            <ShieldBan className="mr-2 h-4 w-4" />
            <span className="text-[13.5px] font-semibold">6:12 PM · Jordan · Blocked Instagram</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

