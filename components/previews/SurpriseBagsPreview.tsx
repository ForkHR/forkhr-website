'use client'

import { Check, Clock, Lock, Minus, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/navigation/Logo'
import { money } from './bits'
import { Bar, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Point, type Tone } from './played'

/*
 * Surprise bags, played (2026-12-07, the owner: the demos "look cheap and poor quality"). Today's
 * orders at Juniper Coffee, Main St, as the staff see them, and Sam's phone on the shop's own page
 * (app.forkhr.com/grab/<slug>, the shop's colour, no app and no account):
 *   1–3  Sam picks 2 bags, Reserve, then Pay $13.49 (2 × $6.00 and the $1.49 service fee)
 *   4    the order lands at the top of the list with its code, K7RT, and "New"; the count drops to
 *        3 left of 8, and whoever is on shift gets the push (its words: "New surprise bag order",
 *        "Sam · 2 bags · pick up Today, 5–6 PM", backend/utils/grabBagNotify.js)
 *   5–6  the phone steps away, the push shows, and the order is marked Got it
 * The public page's words are GrabShopPage.jsx's ("N left", "worth about", "Pick up Today, 5–6 PM ·
 * order by 5:45 PM"); the order tones are the app's (New amber, Got it blue). Same cast and numbers
 * as the /surprise-bags page: Pastry bag $6.00 worth about $18.00, 8 a day, Sam reserves 2 at
 * 2:18 PM, code K7RT; Omar K. R9KD, Leah P. M3TA, Kenji T. C7HF earlier.
 */

const BRAND = '#1F6F5C'
type Order = { code: string; name: string; bags: number; at: string }
const EARLIER: Order[] = [
  { code: 'C7HF', name: 'Kenji T.', bags: 1, at: '1:52 PM' },
  { code: 'M3TA', name: 'Leah P.', bags: 1, at: '12:40 PM' },
  { code: 'R9KD', name: 'Omar K.', bags: 1, at: '11:05 AM' },
]
const SAM: Order = { code: 'K7RT', name: 'Sam O.', bags: 2, at: '2:18 PM' }

const STEPS = 6
const DELAYS = [1500, 1200, 1300, 1500, 1100, 1300]

export default function SurpriseBagsPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const phoneOn = step >= 1 && step <= 4
  const landed = step >= 4
  const seen = step >= 6
  const left = landed ? 3 : 5
  const sold = 8 - left
  const bags = step >= 2 ? 2 : 1

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: at('got-it', 0.55),
    6: nudge(at('got-it', 0.55), 30, 30),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The Orders page */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <span className="text-[17px] font-semibold">Orders</span>
        <span className="text-[13px] text-warm-500">Main St · Today</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-warm-600">
          <span className="pv-live inline-block h-2 w-2 rounded-full bg-ok-500 text-ok-500" />
          <span key={left} className={cn('tabular-nums', animate && landed && 'pv-fade-in')}>{left}</span> left today
        </span>
      </div>

      <div className="min-h-[248px]">
        {/* Sam's order, once paid, at the top */}
        <div className={cn('grid transition-[grid-template-rows,opacity] duration-500 ease-out', landed ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
          <div className="overflow-hidden">
            <OrderRow
              order={SAM}
              fresh={!seen}
              tone={seen ? 'brand' : 'warn'}
              words={seen ? 'Got it' : 'New'}
              action={
                !seen && (
                  <span data-wb="got-it" className="relative inline-flex h-8 shrink-0 items-center rounded-full bg-warm-950 px-3 text-[12.5px] font-semibold text-white">
                    Got it
                    <Press on={animate && step === 5} />
                  </span>
                )
              }
            />
          </div>
        </div>
        {EARLIER.map((o) => (
          <OrderRow key={o.code} order={o} tone="brand" words="Got it" />
        ))}
      </div>

      {/* Availability: today's count for the bag */}
      <div className="flex items-center gap-4 border-t border-warm-100 bg-[#FCFBFA] px-5 py-3.5">
        <ProductTile art="croissant" size={40} tint="#EFE6D8" className="rounded-xl" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2 text-[13px]">
            <span className="truncate font-semibold">Pastry bag</span>
            <span className="shrink-0 text-warm-500">
              <b className="font-semibold tabular-nums text-warm-950">{sold}</b> sold · <b className="font-semibold tabular-nums text-warm-950">{left}</b> left
            </span>
          </div>
          <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-warm-100">
            <span className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${(sold / 8) * 100}%`, background: BRAND }} />
          </div>
        </div>
        <div className="hidden shrink-0 flex-col items-center @md:flex">
          <span className="inline-flex h-8 items-center gap-2 rounded-full border border-warm-200 px-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-warm-100 text-warm-600">
              <Minus className="h-3 w-3" />
            </span>
            <span className="w-3 text-center text-[13px] font-semibold tabular-nums">{left}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-warm-100 text-warm-600">
              <Plus className="h-3 w-3" />
            </span>
          </span>
          <span className="mt-0.5 text-[11px] text-warm-500">left of 8</span>
        </div>
      </div>

      {/* Sam's phone: the shop's own page, no app and no account */}
      <div
        className={cn(
          'pointer-events-none absolute right-3 top-[60px] z-20 w-[208px] rounded-[30px] bg-warm-950 p-[6px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && phoneOn ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-[24px] bg-white">
          <div className="flex items-center justify-center gap-1 bg-warm-50 py-1.5 text-[11px] text-warm-500">
            <Lock className="h-2.5 w-2.5" /> app.forkhr.com/grab/juniper
          </div>
          <div className="px-3.5 pb-3.5 pt-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: BRAND }}>
                <ProductTile art="hot_beverage" size={22} tint="transparent" />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold">Juniper Coffee</span>
                <span className="block text-[11.5px] text-warm-500">Main St</span>
              </span>
            </div>

            <div className="relative mt-2.5 h-[214px]">
              {/* The bag, picked */}
              <PhoneScreen on={step <= 2}>
                <div className="overflow-hidden rounded-2xl border border-warm-100">
                  <div className="relative flex h-[74px] items-center justify-center gap-1 bg-[#EFE6D8]">
                    <ProductTile art="paper_bag" size={58} tint="transparent" />
                    <ProductTile art="croissant" size={34} tint="transparent" className="-ml-5 mt-6" />
                    <span className="absolute left-2 top-2 rounded-full bg-white px-1.5 text-[11px] font-semibold text-warm-800">5 left</span>
                  </div>
                  <div className="px-2.5 py-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[13.5px] font-semibold">Pastry bag</span>
                      <span className="text-[13.5px] font-semibold tabular-nums">{money(6)}</span>
                    </div>
                    <div className="text-right text-[11px] text-warm-500">worth about {money(18)}</div>
                    <div className="mt-0.5 flex items-start gap-1 text-[11.5px] leading-snug text-warm-600">
                      <Clock className="mt-0.5 h-3 w-3 shrink-0" />
                      <span>Pick up Today, 5–6 PM</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 items-center gap-2 rounded-full border border-warm-200 px-1">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-warm-100 text-warm-500">
                      <Minus className="h-3 w-3" />
                    </span>
                    <span className="w-2.5 text-center text-[13.5px] font-semibold tabular-nums">{bags}</span>
                    <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-warm-100 text-warm-800">
                      <Plus className="h-3 w-3" />
                      <Press on={animate && step === 1} />
                    </span>
                  </span>
                  <PhoneButton press={animate && step === 2} className="flex-1">
                    Reserve
                  </PhoneButton>
                </div>
              </PhoneScreen>

              {/* Paying */}
              <PhoneScreen on={step === 3}>
                <div className="space-y-1.5 text-[12.5px]">
                  <div className="text-[14px] font-semibold">Pay Juniper Coffee</div>
                  <PayLine label="Pastry bag × 2" value={money(12)} />
                  <PayLine label="Service fee" value={money(1.49)} />
                  <div className="border-t border-warm-100 pt-1.5">
                    <PayLine label="Total" value={money(13.49)} strong />
                  </div>
                  <div className="text-[11.5px] text-warm-500">Pick up Today, 5–6 PM · order by 5:45 PM</div>
                </div>
                <span className="relative flex h-10 items-center justify-center rounded-full bg-warm-950 text-[13.5px] font-semibold text-white">
                  Pay {money(13.49)}
                  <Press on={animate && step === 3} />
                </span>
              </PhoneScreen>

              {/* Reserved */}
              <PhoneScreen on={step === 4}>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full" style={{ background: BRAND }}>
                    <Check className="h-6 w-6 text-white" strokeWidth={2.6} />
                  </span>
                  <span className="mt-2 text-[15px] font-semibold">You’re all set</span>
                  <span className="text-[12px] text-warm-500">Show this code at the counter</span>
                  <span className="mt-2 rounded-xl bg-warm-100 px-4 py-1.5 font-mono text-[20px] font-semibold tracking-[0.18em]">K7RT</span>
                  <span className="mt-2 text-[12px] text-warm-500">Today, 5–6 PM · 2 bags</span>
                </div>
              </PhoneScreen>
            </div>
          </div>
        </div>
      </div>

      {/* The push whoever is on shift gets */}
      {animate && (
        <div className="pointer-events-none absolute bottom-3 left-1/2">
          <Bar on={step === 5} className="py-2 pl-2 pr-[18px]">
            <span className="mr-2.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white">
              <LogoMark size={18} className="text-warm-950" />
            </span>
            <span className="leading-tight">
              <span className="block text-[13.5px] font-semibold">New surprise bag order</span>
              <span className="block text-[12.5px] text-white/70">Sam · 2 bags · pick up Today, 5–6 PM</span>
            </span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function OrderRow({ order, tone, words, fresh = false, action }: { order: Order; tone: Tone; words: string; fresh?: boolean; action?: ReactNode }) {
  return (
    <div className={cn('flex items-center gap-3 border-b border-warm-100 px-5 py-2.5 transition-colors duration-500', fresh && 'bg-warn-50/60')}>
      <span
        className={cn(
          'inline-flex h-8 w-[56px] shrink-0 items-center justify-center rounded-lg font-mono text-[12.5px] font-semibold tracking-[0.14em] transition-colors duration-300',
          fresh ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-700',
        )}
      >
        {order.code}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-semibold">{order.name}</div>
        <div className="truncate text-[12.5px] text-warm-500">
          {order.bags} {order.bags === 1 ? 'bag' : 'bags'} · pick up 5–6 PM · paid {order.at}
        </div>
      </div>
      {action}
      <StatusPill tone={tone}>{words}</StatusPill>
    </div>
  )
}

function PhoneScreen({ on, children }: { on: boolean; children: ReactNode }) {
  return <div className={cn('absolute inset-0 flex flex-col justify-between gap-2 transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0')}>{children}</div>
}

function PhoneButton({ children, press, className }: { children: ReactNode; press: boolean; className?: string }) {
  return (
    <span className={cn('relative flex h-9 items-center justify-center rounded-full text-[13.5px] font-semibold text-white', className)} style={{ background: BRAND }}>
      {children}
      <Press on={press} />
    </span>
  )
}

function PayLine({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={cn('flex justify-between', strong ? 'font-semibold' : 'text-warm-600')}>
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}
