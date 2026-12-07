'use client'

import { Camera, Check, ChevronLeft, Flag, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Press, ProductTile, usePlayed, type Art } from './played'

/*
 * Checking a delivery in at the back door, on a phone, played (2026-12-07, the owner: the demos "look
 * cheap and poor quality"). The app's Receive order screen for Bluebird Dairy's order #1049: a line per
 * item with what came against what was ordered, and a flag on each line for what went wrong.
 *   1–3  a tap on the eggs' flag opens the issue sheet: Damaged, one case, a photo, and what the café
 *        wants (Credit); Add issue
 *   4    the line says it, and the foot counts it with the pending credit
 *   5–6  Submit receipt: Bluebird isn't on Fork, so the issue goes to them as an email
 * The app's words (the phone's constants/orderIssues.js): Short quantity, Damaged, Spoiled, Wrong item;
 * for damaged goods Credit, Return or Refund; the "Email {vendor} about the discrepancies" switch and
 * Submit receipt. Taps are a finger's, so there is no pointer, only the press.
 */

type Line = { id: string; art: Art; name: string; ordered: number; unit: string }
const LINES: Line[] = [
  { id: 'whole', art: 'glass_of_milk', name: 'Whole milk', ordered: 8, unit: 'gallons' },
  { id: 'oat', art: 'milk_carton', name: 'Oat milk', ordered: 2, unit: 'cases' },
  { id: 'eggs', art: 'egg', name: 'Eggs', ordered: 1, unit: 'case, 15 dozen' },
  { id: 'butter', art: 'butter', name: 'Butter', ordered: 1, unit: 'case, 36 lb' },
]
const KINDS = ['Short quantity', 'Damaged', 'Spoiled', 'Wrong item']
// What a damaged line may ask for (resolutionOptionsFor: no "Keep it — bill me" for damaged goods)
const ASKS = ['Credit', 'Return', 'Refund']

const STEPS = 6
const DELAYS = [1100, 1200, 1200, 900, 1400, 1100]

export default function ReceivingPreview({ className }: { className?: string }) {
  const { ref, step, animate } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const sheet = animate && step >= 1 && step <= 3
  const damaged = step >= 2
  const flagged = step >= 4
  const sent = step >= 6

  return (
    <div ref={ref} className={cn('relative h-[492px] text-warm-950', className)}>
      <div className="px-4 pt-1">
        <div className="flex items-center gap-1.5">
          <ChevronLeft className="-ml-1 h-5 w-5 text-warm-500" />
          <span className="text-[17px] font-semibold">Receive order</span>
        </div>
        <div className="mt-0.5 truncate text-[12.5px] text-warm-500">Bluebird Dairy · #1049 · Thu 6:30 AM</div>
      </div>

      {/* A new delivery each loop: the lines and the foot come in fresh */}
      <div key={step === 0 ? 'fresh' : 'checked'} className={cn(animate && step === 0 && 'pv-fade-in')}>
      <div className="mt-3 border-t border-warm-100">
        {LINES.map((l) => {
          const issue = l.id === 'eggs' && flagged
          return (
            <div key={l.id} className={cn('flex items-center gap-2.5 border-b border-warm-100 px-4 py-2.5 transition-colors duration-300', issue && 'bg-warn-50/60')}>
              <ProductTile art={l.art} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold">{l.name}</span>
                {issue ? (
                  <span className="pv-fade-in block truncate text-[12px] font-medium text-warn-700">Damaged · Credit</span>
                ) : (
                  <span className="block truncate text-[12px] text-warm-500">
                    {l.ordered} {l.unit}
                  </span>
                )}
              </span>
              <span className={cn('inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[12.5px] font-semibold tabular-nums', issue ? 'bg-warn-100 text-warn-700' : 'bg-ok-50 text-ok-700')}>
                {!issue && <Check className="h-3.5 w-3.5" strokeWidth={2.6} />}
                {l.ordered}/{l.ordered}
              </span>
              <span className={cn('relative -mr-1.5 inline-flex h-8 w-7 shrink-0 items-center justify-center rounded-full', issue ? 'text-warn-600' : 'text-warm-400')}>
                <Flag className={cn('h-4 w-4', issue && 'fill-current')} />
                <Press on={animate && l.id === 'eggs' && step === 1} delay={250} />
              </span>
            </div>
          )
        })}
      </div>

      {/* The foot: what was flagged, the email switch, Submit receipt */}
      <div className="px-4 pt-3">
        <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
          <span className="text-warm-500">{flagged ? '1 item flagged' : 'No issues'}</span>
          {flagged && (
            <span className="pv-fade-in tabular-nums text-warm-500">
              Pending credit <span className="font-semibold text-warm-950">−$41.25</span>
            </span>
          )}
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-warm-50 px-3 py-2.5 ring-1 ring-warm-100">
          <span className="min-w-0 text-[12.5px] leading-snug text-warm-700">Email Bluebird Dairy about the discrepancies</span>
          <span className={cn('relative h-[22px] w-[38px] shrink-0 rounded-full transition-colors duration-300', flagged ? 'bg-ok-500' : 'bg-warm-300')}>
            <span className={cn('absolute top-[3px] h-4 w-4 rounded-full bg-white shadow transition-[left] duration-300', flagged ? 'left-[19px]' : 'left-[3px]')} />
          </span>
        </div>
        <div
          className={cn(
            'relative mt-2.5 flex h-11 items-center justify-center gap-1.5 rounded-full text-[14px] font-semibold transition-colors duration-300',
            sent ? 'bg-ok-50 text-ok-700' : 'bg-warm-950 text-white',
          )}
        >
          {sent ? (
            <span key="sent" className="pv-fade-in inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4" /> Emailed to Bluebird Dairy
            </span>
          ) : (
            'Submit receipt'
          )}
          <Press on={animate && step === 5} delay={500} />
        </div>
      </div>
      </div>

      {/* The issue sheet */}
      <div className={cn('pointer-events-none absolute inset-0 z-10 bg-warm-950/30 transition-opacity duration-300', sheet ? 'opacity-100' : 'opacity-0')} />
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 z-20 rounded-t-[22px] bg-white px-4 pb-9 pt-2.5 shadow-[0_-18px_40px_-20px_rgba(27,26,25,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          sheet ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <span className="mx-auto block h-1 w-9 rounded-full bg-warm-200" />
        <div className="mt-2.5 flex items-center gap-2.5">
          <ProductTile art="egg" size={32} />
          <span className="min-w-0">
            <span className="block truncate text-[14.5px] font-semibold">Eggs · 1 case, 15 dozen</span>
            <span className="block text-[12px] text-warm-500">What went wrong?</span>
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {KINDS.map((k) => {
            const on = k === 'Damaged' && damaged
            return (
              <span key={k} className={cn('relative inline-flex h-8 items-center rounded-full border px-3 text-[12.5px] font-medium transition-colors duration-200', on ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200 text-warm-700')}>
                {k}
                <Press on={animate && k === 'Damaged' && step === 2} delay={200} />
              </span>
            )
          })}
        </div>
        <div className={cn('transition-opacity duration-300', damaged ? 'opacity-100' : 'opacity-40')}>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="text-[12.5px] text-warm-500">How many</span>
            <span className="rounded-full bg-warm-100 px-2.5 py-1 text-[12.5px] font-semibold">1 case</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] text-warm-500">
              <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px] bg-warn-50">
                {damaged ? <ProductTile art="egg" size={36} tint="#FDECC8" className="rotate-12" /> : <Camera className="h-4 w-4" />}
              </span>
              Photo
            </span>
          </div>
          <div className="mt-3 text-[12.5px] text-warm-500">What you want</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {ASKS.map((a, i) => (
              <span key={a} className={cn('inline-flex h-8 items-center rounded-full border px-3 text-[12.5px] font-medium', i === 0 ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200 text-warm-700')}>
                {a}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mt-3.5 flex h-11 items-center justify-center rounded-full bg-warm-950 text-[14px] font-semibold text-white">
          Add issue
          <Press on={animate && step === 3} delay={300} />
        </div>
      </div>
    </div>
  )
}
