'use client'

import { BadgeCheck, Check, FileSignature, FileText, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Point, type Tone } from './played'

/*
 * Jordan's first week in People → Forms & Documents, played (2026-12-07, the owner: the demos "look
 * cheap and poor quality"). As in the app (frontend CLAUDE.md, a team member's Forms & Documents opens
 * on All; employment forms end "Approved", contracts "Signed", policies "Acknowledged"; an I-9 waits
 * on the employer for Section 2; a document asked for again reads "Document requested"):
 *   1–4  the manager opens the I-9 waiting on them, checks Section 2 and approves it
 *   5–6  on Jordan's phone the employee handbook is read and acknowledged
 *   7–8  the food handler card runs out in 12 days, so a new copy is asked for
 * The first-week guide's ring counts what is done.
 */

const VARIANTS = {
  food: { role: 'New barista · Main St · started Dec 1', cert: 'Food handler card' },
  fitness: { role: 'Front desk · Downtown · started Dec 1', cert: 'CPR & AED certification' },
}

const STEPS = 8
const DELAYS = [1300, 900, 1200, 900, 1500, 1400, 1100, 900]

export default function PeoplePreview({ className, variant = 'food' }: { className?: string; variant?: keyof typeof VARIANTS }) {
  const v = VARIANTS[variant]
  const { ref, step, animate, at: atAny, spots } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2400 })
  // Only what is on screen (a narrow frame hides Ask again)
  const at = (key: string, fx?: number, fy?: number) => (spots[key]?.w ? atAny(key, fx, fy) : null)

  const sheetOn = step === 2 || step === 3
  const i9Done = step >= 4
  const phoneOn = step === 5
  const handbookDone = step >= 6
  const requested = step >= 8
  const done = 8 + (i9Done ? 1 : 0) + (handbookDone ? 1 : 0)

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('review-i9'),
    2: at('review-i9'),
    3: at('approve-i9'),
    4: nudge(at('approve-i9'), -40, 50),
    5: null,
    6: null,
    7: at('ask-cert'),
    8: nudge(at('ask-cert'), -50, 40),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  const rows: { key: string; icon: ReactNode; tint: string; name: string; line: string; end: ReactNode }[] = [
    {
      key: 'i9',
      icon: <FileText className="h-4 w-4" />,
      tint: 'bg-forest-100 text-forest-700',
      name: 'I-9',
      line: i9Done ? 'Form · Section 2 checked Dec 7' : 'Form · Section 2 waits on you',
      end: i9Done ? (
        <Status tone="ok">Approved</Status>
      ) : (
        <span data-wb="review-i9" className="relative inline-flex h-8 items-center rounded-full bg-warm-950 px-3.5 text-[13px] font-semibold text-white">
          Review
          <Press on={animate && step === 1} />
        </span>
      ),
    },
    { key: 'w4', icon: <FileText className="h-4 w-4" />, tint: 'bg-forest-100 text-forest-700', name: 'W-4 and direct deposit', line: 'Forms · filled on a phone Dec 1', end: <Status tone="ok">Approved</Status> },
    { key: 'contract', icon: <FileSignature className="h-4 w-4" />, tint: 'bg-plum-100 text-plum-600', name: 'Employment agreement', line: 'Contract · signed on a phone Dec 1', end: <Status tone="ok">Signed</Status> },
    {
      key: 'handbook',
      icon: <ShieldCheck className="h-4 w-4" />,
      tint: 'bg-warn-100 text-warn-700',
      name: 'Employee handbook',
      line: handbookDone ? 'Policy · acknowledged Dec 7' : 'Policy · due Dec 8',
      end: handbookDone ? <Status tone="ok">Acknowledged</Status> : <Status tone="warn">To acknowledge</Status>,
    },
    {
      key: 'cert',
      icon: <BadgeCheck className="h-4 w-4" />,
      tint: 'bg-ok-100 text-ok-700',
      name: v.cert,
      line: requested ? 'Certificate · a new copy is asked for' : 'Certificate · runs out Dec 19',
      end: requested ? (
        <Status tone="brand">Document requested</Status>
      ) : (
        <span className="flex items-center gap-2">
          <Status tone="warn">Expires soon</Status>
          <span data-wb="ask-cert" className="relative hidden h-8 items-center rounded-full border border-warm-200 px-3 text-[13px] font-medium text-warm-700 @md:inline-flex">
            Ask again
            <Press on={animate && step === 7} />
          </span>
        </span>
      ),
    },
  ]

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      {/* The person */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <Face who="jordan" size={40} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold">Jordan Lee</span>
          <span className="block truncate text-[12.5px] text-warm-500">{v.role}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2.5">
          <Ring done={done} of={12} />
          <span className="hidden text-[12.5px] leading-tight text-warm-500 @md:block">
            First-week guide
            <span className="block font-semibold tabular-nums text-warm-950">{done} of 12 done</span>
          </span>
        </span>
      </div>

      {/* Forms & Documents, on All */}
      <div className="flex items-center gap-1 border-b border-warm-100 px-5 py-2.5 text-[12.5px]">
        <span className="inline-flex h-7 items-center rounded-full bg-warm-950 px-3 font-semibold text-white">All</span>
        <span className="inline-flex h-7 items-center rounded-full px-3 text-warm-600">Forms</span>
        <span className="inline-flex h-7 items-center rounded-full px-3 text-warm-600">Contracts</span>
        <span className="hidden h-7 items-center rounded-full px-3 text-warm-600 @md:inline-flex">Documents</span>
      </div>

      <div key={step === 0 ? 'fresh' : 'on'} className={cn(animate && step === 0 && 'pv-fade-in')}>
        {rows.map((r) => (
          <div key={r.key} className={cn('flex items-center gap-3 border-b border-warm-100 px-5 py-2.5 transition-colors duration-300 last:border-b-0', (r.key === 'i9' && step === 4) || (r.key === 'handbook' && step === 6) ? 'bg-ok-50/70' : '')}>
            <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', r.tint)}>{r.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold">{r.name}</span>
              <span className="block truncate text-[12px] text-warm-500">{r.line}</span>
            </span>
            {r.end}
          </div>
        ))}
      </div>

      {/* Section 2 of the I-9, checked by the manager */}
      <div
        className={cn(
          'absolute bottom-0 right-0 top-0 z-10 flex w-[min(300px,88%)] flex-col border-l border-warm-100 bg-white shadow-[-24px_0_48px_-28px_rgba(27,26,25,0.45)] transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && sheetOn ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0',
        )}
      >
        <div className="border-b border-warm-100 px-4 py-3.5">
          <div className="text-[15px] font-semibold">I-9 · Section 2</div>
          <div className="text-[12.5px] text-warm-500">Jordan Lee · filled in Dec 1</div>
        </div>
        <div className="flex-1 px-4 py-3 text-[13px]">
          {[
            ['Citizenship', 'US citizen'],
            ['Document seen', 'US passport'],
            ['Expires', 'Mar 2031'],
            ['First day', 'Dec 1, 2026'],
          ].map(([l, val]) => (
            <div key={l} className="flex items-center justify-between gap-3 border-b border-warm-100 py-2 last:border-b-0">
              <span className="text-warm-500">{l}</span>
              <span className="font-medium">{val}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 border-t border-warm-100 px-4 py-3">
          <span className="inline-flex h-9 flex-1 items-center justify-center rounded-full border border-warm-200 text-[13px] text-warm-700">Ask for changes</span>
          <span data-wb="approve-i9" className="relative inline-flex h-9 flex-1 items-center justify-center rounded-full bg-warm-950 text-[13px] font-semibold text-white">
            Approve
            <Press on={animate && step === 3} />
          </span>
        </div>
      </div>

      {/* Jordan's phone: the handbook, acknowledged */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-4 right-4 z-20 w-[220px] rounded-[26px] bg-warm-950 p-[6px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && phoneOn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-[21px] bg-white px-3.5 pb-3.5 pt-3">
          <div className="flex items-center gap-1.5 text-[11.5px] text-warm-500">
            <Face who="jordan" size={16} /> Jordan’s phone
          </div>
          <div className="mt-2 text-[14px] font-semibold">Employee handbook</div>
          <div className="text-[12px] text-warm-500">12 pages · read to the end</div>
          <div className="mt-2 space-y-1.5">
            {[100, 92, 96, 70].map((w, i) => (
              <span key={i} className="block h-1.5 rounded-full bg-warm-100" style={{ width: `${w}%` }} />
            ))}
          </div>
          <span className="relative mt-3 flex h-9 items-center justify-center rounded-full bg-warm-950 text-[13px] font-semibold text-white">
            Acknowledge
            <Press on={animate && phoneOn} delay={900} />
          </span>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={step === 4} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">I-9 approved</span>
          </Bar>
          <Bar on={step === 6} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Jordan acknowledged the handbook</span>
          </Bar>
          <Bar on={requested} className="pr-[18px]">
            <span className="text-[14px] font-semibold">Asked Jordan for a new copy</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <StatusPill tone={tone}>{children}</StatusPill>
}

/** The first-week guide's ring: how much of it is done. */
function Ring({ done, of }: { done: number; of: number }) {
  const r = 15
  const c = 2 * Math.PI * r
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" className="shrink-0 -rotate-90">
      <circle cx="19" cy="19" r={r} fill="none" stroke="#EEEBE8" strokeWidth="4" />
      <circle cx="19" cy="19" r={r} fill="none" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - done / of)} className="transition-[stroke-dashoffset] duration-700" />
    </svg>
  )
}
