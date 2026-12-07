'use client'

import { Ban, Calendar, Check, Clock, Mail, Minus, Plus, ShoppingCart, TrendingDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Pointer, Press, ProductTile, nudge, usePlayed, type Art, type Point } from './played'

/*
 * A new order to a vendor that isn't on Fork, played (2026-12-07, the owner: the demos "look cheap
 * and poor quality"). The app's New order page for Bluebird Dairy at Main St: the vendor's terms
 * under its name, the fill cards, the filter chips (In cart · Below par · Out, then the categories),
 * each item with its picture, what is on hand against par, a stepper and the line's money.
 *   1–2  the pointer presses Add on "Last until Thu": three items fill to hold par, and the summary
 *        says what is left to reach the vendor's $150 minimum (the app refuses an order under it)
 *   3–4  one more case of butter: the minimum is met and Place order wakes up
 *   5–6  Place order: Bluebird isn't on Fork, so the order goes out as an email
 * Words are the app's: the fill card "Last until Thu" with "3 items to hold par" and Add / In cart,
 * the chips In cart, Below par and Out.
 */

type Item = { id: string; art: Art; name: string; unit: string; price: number; have: number; par: number; fill: number }
const ITEMS: Item[] = [
  { id: 'whole', art: 'glass_of_milk', name: 'Whole milk', unit: 'gallon', price: 4.1, have: 4, par: 12, fill: 8 },
  { id: 'oat', art: 'milk_carton', name: 'Oat milk, 32 oz', unit: 'case of 6', price: 21.5, have: 1, par: 3, fill: 2 },
  { id: 'eggs', art: 'egg', name: 'Eggs, 15 dozen', unit: 'case', price: 41.25, have: 0, par: 1, fill: 1 },
  { id: 'butter', art: 'butter', name: 'Butter, 36 lb', unit: 'case', price: 38, have: 1, par: 1, fill: 0 },
]
const MINIMUM = 150

const money = (n: number) => `$${n.toFixed(2)}`

const STEPS = 6
const DELAYS = [1100, 1300, 1300, 1100, 1300, 1200]

export default function SupplyPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const filled = step >= 2
  const butterAdded = step >= 4
  const sent = step >= 6
  const qty = (it: Item) => (filled ? it.fill : 0) + (it.id === 'butter' && butterAdded ? 1 : 0)
  const lines = ITEMS.filter((it) => qty(it) > 0)
  const total = ITEMS.reduce((sum, it) => sum + qty(it) * it.price, 0)
  const short = MINIMUM - total
  const canPlace = lines.length > 0 && short <= 0
  const fillTotal = ITEMS.reduce((sum, it) => sum + it.fill * it.price, 0)

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('fill-add'),
    2: nudge(at('fill-add'), -40, 46),
    3: at('plus-butter'),
    4: nudge(at('plus-butter'), 12, 26),
    5: at('place'),
    6: nudge(at('place'), -60, 40),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The vendor, its terms, and the day it delivers */}
      <div className="flex items-center gap-3 px-5 pb-2 pt-4">
        <ProductTile art="milk_carton" size={44} tint="#E3EEFF" className="rounded-[12px]" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[17px] font-semibold">Bluebird Dairy</div>
          <div className="flex items-center gap-1.5 truncate text-[12.5px] text-warm-500">
            <Mail className="h-3.5 w-3.5 shrink-0" /> Not on Fork · orders go out by email
          </div>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-warm-200 px-3 py-1.5 text-[12.5px] font-medium @md:inline-flex">
          <Calendar className="h-3.5 w-3.5 text-warm-500" /> Thu, Dec 10
        </span>
      </div>
      <div className="truncate px-5 pb-3 text-[12.5px] text-warm-500">Delivers Tue · Thu · Sat · order by 4 PM the day before · $150 minimum</div>

      {/* Fill cards */}
      <div className="grid grid-cols-1 gap-2 px-5 @md:grid-cols-2">
        <FillCard icon={<Clock className="h-4 w-4" />} title="Repeat last order" info="6 items · Monday" value="$212.60" className="hidden @md:grid" />
        <FillCard
          icon={<Calendar className="h-4 w-4" />}
          title="Last until Thu"
          info="3 items to hold par"
          value={money(fillTotal)}
          applied={filled}
          spot="fill-add"
          press={animate && step === 1}
        />
      </div>

      {/* Filter chips */}
      <div className="mt-3 flex items-center gap-1.5 overflow-hidden whitespace-nowrap border-b border-warm-100 px-5 pb-3 [mask-image:linear-gradient(to_right,black_82%,transparent)]">
        <Chip icon={<ShoppingCart className="h-3.5 w-3.5" />} label="In cart" count={lines.length} />
        <Chip icon={<TrendingDown className="h-3.5 w-3.5 text-warn-600" />} label="Below par" count={3} />
        <Chip icon={<Ban className="h-3.5 w-3.5 text-[#DC2626]" />} label="Out" count={1} />
        <span className="mx-1 h-5 w-px shrink-0 bg-warm-200" />
        <span className="inline-flex h-8 shrink-0 items-center rounded-full bg-warm-950 px-3 text-[12.5px] font-semibold text-white">All</span>
        <Chip label="Milk & cream" count={2} />
        <Chip label="Eggs & butter" count={2} />
      </div>

      {/* Items */}
      <div>
        {ITEMS.map((it) => {
          const q = qty(it)
          const below = it.have < it.par
          const out = it.have === 0
          return (
            <div key={it.id} className={cn('grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-warm-100 px-5 py-2.5 transition-colors duration-300 @md:grid-cols-[minmax(0,1fr)_auto_72px]', q > 0 && 'bg-forest-50/50')}>
              <span className="flex min-w-0 items-center gap-3">
                <ProductTile art={it.art} size={40} />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold">{it.name}</span>
                  <span className="block truncate text-[12.5px] text-warm-500">
                    <span className="hidden @md:inline">{money(it.price)} / {it.unit} · </span>
                    <span className={cn(out ? 'font-medium text-[#B91C1C]' : below ? 'font-medium text-warn-700' : '')}>
                      {it.have} on hand · par {it.par}
                    </span>
                  </span>
                </span>
              </span>
              <span className="inline-flex h-9 items-center rounded-full border border-warm-200 bg-white">
                <span className="inline-flex h-9 w-8 items-center justify-center text-warm-500">
                  <Minus className="h-3.5 w-3.5" />
                </span>
                <span key={q} className={cn('w-6 text-center text-[14px] font-semibold tabular-nums', q > 0 ? 'pv-fade-in text-warm-950' : 'text-warm-400')}>
                  {q}
                </span>
                <span data-wb={`plus-${it.id}`} className="relative inline-flex h-9 w-8 items-center justify-center rounded-full text-warm-700">
                  <Plus className="h-3.5 w-3.5" />
                  <Press on={animate && it.id === 'butter' && step === 3} />
                </span>
              </span>
              <span className={cn('hidden text-right text-[13.5px] font-semibold tabular-nums @md:block', q > 0 ? 'text-warm-950' : 'text-warm-300')}>{money(q * it.price)}</span>
            </div>
          )
        })}
      </div>

      {/* Order summary */}
      <div className="flex items-center gap-3 bg-[#FCFBFA] px-5 py-3.5">
        <div className="min-w-0 flex-1">
          <div className="text-[12.5px] text-warm-500">{lines.length ? `${lines.length} items · delivery Thu, Dec 10` : 'Nothing in the cart yet'}</div>
          <div className="flex items-baseline gap-2">
            <span className="text-[18px] font-semibold tabular-nums">{money(total)}</span>
            {lines.length > 0 && short > 0 && <span className="pv-fade-in truncate text-[12.5px] font-medium text-warn-700">{money(short)} to the $150 minimum</span>}
            {canPlace && <span className="pv-fade-in text-[12.5px] font-medium text-ok-700">Minimum met</span>}
          </div>
        </div>
        <span
          data-wb="place"
          className={cn(
            'relative inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-semibold transition-colors duration-300',
            canPlace ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400',
          )}
        >
          Place order
          <Press on={animate && step === 5} />
        </span>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-[78px] left-1/2">
          <Bar on={sent} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Order #1049 emailed to Bluebird Dairy</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function FillCard({
  icon,
  title,
  info,
  value,
  applied = false,
  spot,
  press = false,
  className,
}: {
  icon: ReactNode
  title: string
  info: string
  value: string
  applied?: boolean
  spot?: string
  press?: boolean
  className?: string
}) {
  return (
    <div className={cn('grid grid-cols-[36px_minmax(0,1fr)] gap-x-3 rounded-[14px] border bg-white p-3 transition-colors duration-300', applied ? 'border-warm-950' : 'border-warm-200', className)}>
      <span className={cn('row-span-2 inline-flex h-9 w-9 items-center justify-center rounded-[10px] transition-colors duration-300', applied ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-700')}>{icon}</span>
      <span className="flex min-w-0 items-center justify-between gap-2">
        <span className="truncate text-[13.5px] font-semibold">{title}</span>
        <span
          data-wb={spot}
          className={cn(
            'relative inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2.5 text-[12.5px] font-semibold transition-colors duration-300',
            applied ? 'bg-warm-950 text-white' : 'border border-warm-200 text-warm-800',
          )}
        >
          {applied && <Check className="h-3.5 w-3.5" strokeWidth={2.6} />}
          {applied ? 'In cart' : 'Add'}
          <Press on={press} />
        </span>
      </span>
      <span className="mt-0.5 flex min-w-0 items-baseline justify-between gap-2">
        <span className="truncate text-[12.5px] text-warm-500">{info}</span>
        <span className="shrink-0 text-[13px] font-semibold tabular-nums">{value}</span>
      </span>
    </div>
  )
}

function Chip({ icon, label, count }: { icon?: ReactNode; label: string; count: number }) {
  return (
    <span className={cn('inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-warm-200 bg-white px-3 text-[12.5px] font-medium transition-opacity duration-300', count === 0 && 'opacity-45')}>
      {icon}
      {label}
      <span className="rounded-full bg-warm-100 px-1.5 text-[11.5px] font-semibold tabular-nums text-warm-600">{count}</span>
    </span>
  )
}
