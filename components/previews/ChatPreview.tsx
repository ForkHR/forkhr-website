'use client'

import { Hash, SendHorizontal, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Typing } from './bits'
import { Bar, Face, Pointer, Press, ProductTile, nudge, usePlayed, type Person, type Point } from './played'

/*
 * The team's Messages, played (2026-12-07, the owner: the demos "look cheap and poor quality").
 * As in the app (frontend CLAUDE.md, "Messages is one page and one list" and "The team's chat reads
 * the schedule"): one list holds the team's groups, direct messages and the vendors' threads; Main St
 * team is a group that fills itself from a location rule ("everyone who works at Main St"); a message
 * can mention a group, and "@on shift" reaches the people working right now, its row in the @ list
 * saying how many ("3 working now"); a direct message says whether the coworker is on shift.
 *   1–2  in Main St team, @ in the box opens the list of groups; "on shift" is picked
 *   3–4  the rest is typed, and Send
 *   5    the message lands; the bar says the people on shift got a push
 *   6–7  Luis, Priya and Jordan have seen it, Luis types, and replies
 */

const ROWS: { key: string; name: string; line: string; face?: ReactNode; unread?: number; active?: boolean }[] = [
  { key: 'team', name: 'Main St team', line: 'Maya: Truck’s here early', active: true, face: <GroupTile Icon={Hash} tint="bg-forest-100 text-forest-700" /> },
  { key: 'maya', name: 'Maya Chen', line: 'See you at 6:30 tomorrow', face: <Face who="maya" size={34} /> },
  { key: 'bluebird', name: 'Bluebird Dairy', line: 'Delivery at 7 tomorrow', face: <ProductTile art="milk_carton" size={34} className="rounded-full" /> },
  { key: 'baristas', name: 'Baristas', line: 'Priya: swapped Sat with Luis', unread: 2, face: <GroupTile Icon={Users} tint="bg-plum-100 text-plum-600" /> },
  { key: 'rosa', name: 'Rosa Diaz', line: 'Thanks for covering!', face: <Face who="rosa" size={34} /> },
]

const GROUPS: { key: string; name: string; meta: string; faces: Person[] }[] = [
  { key: 'onshift', name: 'on shift', meta: '3 working now', faces: ['luis', 'priya', 'jordan'] },
  { key: 'managers', name: 'managers', meta: '1 manager', faces: ['ana'] },
  { key: 'baristas', name: 'Baristas', meta: '6 people', faces: ['luis', 'priya', 'rosa'] },
]

const REST = 'can someone grab the dolly?'

const STEPS = 7
const DELAYS = [1400, 1000, 800, 2000, 1000, 1300, 1400]

export default function ChatPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })

  const listOpen = step === 1 || step === 2
  const chipIn = step === 3 || step === 4
  const sent = step >= 5
  const seen = step >= 6
  const replied = step >= 7

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('composer', 0.2, 0.5),
    2: at('group-onshift', 0.35, 0.5),
    3: nudge(at('composer', 0.2, 0.5), 0, 30),
    4: at('send'),
    5: nudge(at('send'), -30, 40),
    6: nudge(at('send'), -30, 40),
    7: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative grid grid-cols-1 text-warm-950 @lg:grid-cols-[200px_minmax(0,1fr)]', className)}>
      {/* The one list: groups, people and vendors together */}
      <aside className="hidden border-r border-warm-100 bg-[#FCFBFA] @lg:block">
        <div className="px-4 pb-2 pt-3.5 text-[16px] font-semibold">Messages</div>
        <div className="flex gap-1 px-3 pb-2 text-[12px]">
          <span className="inline-flex h-6 items-center rounded-full bg-warm-950 px-2.5 font-semibold text-white">All</span>
          <span className="inline-flex h-6 items-center rounded-full bg-warm-100 px-2.5 text-warm-600">Unread</span>
          <span className="inline-flex h-6 items-center rounded-full bg-warm-100 px-2.5 text-warm-600">Vendors</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.key} className={cn('mx-1.5 flex items-center gap-2.5 rounded-xl px-2.5 py-2', r.active && 'bg-warm-100')}>
            {r.face}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{r.name}</span>
              <span className="block truncate text-[12px] text-warm-500">{r.line}</span>
            </span>
            {r.unread && <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-500 px-1.5 text-[11px] font-bold text-white">{r.unread}</span>}
          </div>
        ))}
      </aside>

      {/* The open conversation */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-3">
          <GroupTile Icon={Hash} tint="bg-forest-100 text-forest-700" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-semibold">Main St team</span>
            <span className="block truncate text-[12px] text-warm-500">12 people · everyone who works at Main St</span>
          </span>
          <span className="hidden shrink-0 -space-x-2 @md:flex">
            {(['maya', 'luis', 'priya'] as Person[]).map((p) => (
              <Face key={p} who={p} size={26} ring />
            ))}
          </span>
        </div>

        {/* The thread: new messages come in at the foot and push the rest up */}
        <div key={step === 0 ? 'fresh' : 'on'} className={cn('flex h-[300px] flex-col justify-end gap-3 overflow-hidden bg-[#FCFBFA] px-4 pb-3 [mask-image:linear-gradient(to_bottom,transparent,black_36px)]', animate && step === 0 && 'pv-fade-in')}>
          <Message who="priya" name="Priya Nair" time="1:58 PM">
            Break at 2. Back by 2:30.
          </Message>
          <Message who="maya" name="Maya Chen" time="2:12 PM">
            Truck’s here early. Bluebird dropped 6 cases of oat milk at the back door.
            <span className="mt-2 flex h-[74px] w-[150px] items-center justify-center rounded-xl bg-[#EDEBE7]">
              <ProductTile art="milk_carton" size={58} tint="transparent" />
              <ProductTile art="milk_carton" size={46} tint="transparent" className="-ml-5 mt-4" />
            </span>
          </Message>

          {sent && (
            <div className="pv-msg-in flex flex-col items-end">
              <div className="max-w-[85%] rounded-[18px] rounded-br-md bg-forest-500 px-3.5 py-2 text-[13.5px] leading-snug text-white">
                <b className="font-semibold">@on shift</b> {REST}
              </div>
              <div className="mt-1 flex h-[18px] items-center gap-1.5 text-[12px] text-warm-500">
                {seen ? (
                  <span className="pv-fade-in flex items-center gap-1.5">
                    Seen by
                    <span className="flex -space-x-1.5">
                      {(['luis', 'priya', 'jordan'] as Person[]).map((p) => (
                        <Face key={p} who={p} size={18} ring />
                      ))}
                    </span>
                  </span>
                ) : (
                  'Delivered'
                )}
              </div>
            </div>
          )}

          {seen && !replied && (
            <div className="pv-msg-in flex items-end gap-2">
              <Face who="luis" size={28} />
              <span className="rounded-[18px] rounded-bl-md border border-warm-200 bg-white px-3 py-2.5 text-warm-500">
                <Typing />
              </span>
            </div>
          )}
          {replied && (
            <Message who="luis" name="Luis Romero" time="2:14 PM" className="pv-msg-in">
              On it. Bringing it round now.
            </Message>
          )}
        </div>

        {/* The box */}
        <div className="relative flex items-center gap-2 border-t border-warm-100 px-4 py-3">
          <div data-wb="composer" className={cn('flex h-10 min-w-0 flex-1 items-center overflow-hidden whitespace-nowrap rounded-full border bg-white px-4 text-[13.5px] transition-colors', listOpen || chipIn ? 'border-forest-400' : 'border-warm-200')}>
            {listOpen ? (
              <Typed text="@on" />
            ) : chipIn ? (
              <>
                <span className="mr-1 font-semibold text-forest-700">@on shift</span>
                <Typed text={REST} delay={150} />
              </>
            ) : (
              <span className="text-warm-400">Message Main St team</span>
            )}
          </div>
          <span data-wb="send" className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm-950 text-white">
            <SendHorizontal className="h-[18px] w-[18px]" />
            <Press on={animate && step === 4} delay={700} />
          </span>

          {/* @: the groups this conversation can call */}
          <div
            className={cn(
              'absolute bottom-[62px] left-4 z-10 w-[min(280px,calc(100%-2rem))] rounded-2xl bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(27,26,25,0.5),0_0_0_1px_rgba(27,26,25,0.08)] transition-[opacity,translate] duration-200',
              animate && listOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0',
            )}
          >
            {GROUPS.map((g) => (
              <div
                key={g.key}
                data-wb={`group-${g.key}`}
                className={cn('relative flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-200', g.key === 'onshift' && step === 2 && 'bg-forest-50')}
              >
                <span className="flex shrink-0 -space-x-2">
                  {g.faces.map((p) => (
                    <Face key={p} who={p} size={22} ring />
                  ))}
                </span>
                <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold">@{g.name}</span>
                <span className={cn('shrink-0 text-[12px]', g.key === 'onshift' ? 'font-medium text-ok-700' : 'text-warm-500')}>{g.meta}</span>
                <Press on={animate && g.key === 'onshift' && step === 2} delay={650} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-[14px] left-1/2 @lg:left-[calc(50%+100px)]">
          <Bar on={step === 5}>
            <span className="pr-3 text-[14px] font-semibold">The 3 people on shift got a push</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function GroupTile({ Icon, tint }: { Icon: typeof Hash; tint: string }) {
  return (
    <span className={cn('inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full', tint)}>
      <Icon className="h-4 w-4" strokeWidth={2.2} />
    </span>
  )
}

function Message({ who, name, time, children, className }: { who: Person; name: string; time: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-end gap-2', className)}>
      <Face who={who} size={28} />
      <div className="min-w-0 max-w-[85%]">
        <div className="mb-1 ml-1 text-[12px]">
          <span className="font-semibold text-warm-800">{name}</span> <span className="text-warm-400">{time}</span>
        </div>
        <div className="rounded-[18px] rounded-bl-md border border-warm-200 bg-white px-3.5 py-2 text-[13.5px] leading-snug">{children}</div>
      </div>
    </div>
  )
}

/** Words typed into the box: each letter shows a beat after the one before. */
function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="pv-fade-in" style={{ animationDelay: `${delay + i * 32}ms`, animationDuration: '60ms' }}>
          {ch}
        </span>
      ))}
    </span>
  )
}
