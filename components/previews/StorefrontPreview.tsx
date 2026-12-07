'use client'

import { ChevronRight, Lock, Minus, Plus, Search, ShoppingBag, Store } from 'lucide-react'
import { cn } from '@/lib/utils'
import { money } from './bits'
import { Pointer, Press, ProductTile, nudge, usePlayed, type Art, type Point } from './played'
import { SELLER, SellerLogo, VerifiedTick } from './storefrontBits'

/*
 * A seller's storefront (app.forkhr.com/v/<slug>), played (2026-12-07, the owner: the demos "look
 * cheap and poor quality"). A visitor with no account fills a cart to the seller's minimum:
 *   1–3  the + on Oat milk opens the item's window (it is sold in two pack sizes: the case, picked,
 *        "Save 7%" against the each), one more case, Add to cart
 *   4–6  Whole milk and Half & half straight from their cards; the cart bar counts down to the $150
 *        minimum, then says it is met and Checkout as guest wakes up
 *   7    Checkout as guest: the order on the seller's colour, Thursday's delivery (ordered after the
 *        4 PM cutoff on a Tuesday), $175.52 with the $8 delivery fee and the sales tax
 * The words are the public page's: the categories as chips (the open one in the seller's brand
 * colour), price per pack with what a piece comes to, "2 pack sizes" on a card sold in several, the
 * cart bar's "before tax" and "to the minimum", "Order from … on Fork. Free for buyers." while the
 * cart is empty. Same seller and numbers as the storefront page's other demos (Northside Roasters,
 * oat milk ×2 + whole + half & half = $154.40).
 */

type Item = { id: string; name: string; price: number; unit: string; per: string; line: string; art: Art; tint: string }
const ITEMS: Item[] = [
  { id: 'oat', name: 'Oat milk, barista', price: 46.8, unit: 'case', per: '$3.90 / 32 oz', line: '2 pack sizes', art: 'milk_carton', tint: '#F3ECE1' },
  { id: 'whole', name: 'Whole milk', price: 22.4, unit: 'case', per: '$5.60 / 1 gal', line: 'case · 4 × 1 gal', art: 'glass_of_milk', tint: '#EAF1FB' },
  { id: 'half', name: 'Half & half', price: 38.4, unit: 'case', per: '$3.20 / 1 qt', line: 'case · 12 × 1 qt', art: 'milk_pitcher', tint: '#EEF2F6' },
  { id: 'almond', name: 'Almond milk, barista', price: 50.4, unit: 'case', per: '$4.20 / 32 oz', line: 'case · 12 × 32 oz', art: 'beverage_box', tint: '#EDF3E8' },
]
const CHIPS: { label: string; count: number; art?: Art }[] = [
  { label: 'All', count: 30 },
  { label: 'Milk & alt milk', count: 6, art: 'milk_carton' },
  { label: 'Coffee', count: 8, art: 'coffee_beans' },
  { label: 'Cups & lids', count: 9, art: 'cup_paper' },
  { label: 'Syrups', count: 5, art: 'syrup_amber' },
]
const DELIVERY = 8

const STEPS = 7
const DELAYS = [1200, 1300, 1000, 1200, 1100, 1100, 1300]

export default function StorefrontPreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const windowOpen = step === 2 || step === 3
  const qty: Record<string, number> = {
    oat: step >= 4 ? 2 : 0,
    whole: step >= 5 ? 1 : 0,
    half: step >= 6 ? 1 : 0,
  }
  const count = Object.values(qty).reduce((n, q) => n + q, 0)
  const subtotal = ITEMS.reduce((s, it) => s + it.price * (qty[it.id] || 0), 0)
  const short = Math.max(0, SELLER.minimum - subtotal)
  const met = count > 0 && short === 0
  const tax = Math.round(subtotal * 0.085 * 100) / 100
  const checkout = step >= 7

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('add-oat'),
    2: at('qty-plus'),
    3: at('add-cart', 0.7),
    4: at('add-whole'),
    5: at('add-half'),
    6: at('checkout', 0.6),
    7: nudge(at('checkout', 0.6), 26, 34),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      {/* The storefront's own top bar: the seller, the search, the cart */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-3 @lg:px-5">
        <SellerLogo size={34} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[15px] font-semibold">
            <span className="truncate">{SELLER.name}</span>
            <VerifiedTick size={13} />
          </div>
          <div className="truncate text-[12px] text-warm-500">Delivers Mon–Sat · order by 4 PM · $150 minimum</div>
        </div>
        <span className="hidden h-9 w-[150px] shrink-0 items-center gap-2 rounded-full bg-warm-100 px-3 text-[13px] text-warm-500 @xl:inline-flex">
          <Search className="h-4 w-4" />
          Search
        </span>
        <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-warm-200">
          <ShoppingBag className="h-4 w-4" />
          <span
            className={cn(
              'absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums text-white transition-[opacity,scale] duration-300',
              count ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
            )}
            style={{ background: SELLER.brand }}
          >
            {count || 1}
          </span>
        </span>
      </div>

      {/* The categories as chips, the open one in the seller's colour */}
      <div className="flex gap-2 overflow-hidden px-4 pb-1 pt-3 @lg:px-5">
        {CHIPS.map((c, i) => (
          <span
            key={c.label}
            className={cn(
              'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border pl-1.5 pr-2 text-[13px] font-medium',
              i === 0 ? 'border-transparent pl-3 text-white' : 'border-warm-200 bg-white text-warm-800',
            )}
            style={i === 0 ? { background: SELLER.brand } : undefined}
          >
            {c.art && (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-warm-100">
                <ProductTile art={c.art} size={20} tint="transparent" />
              </span>
            )}
            {c.label}
            <span className={cn('rounded-full px-1.5 text-[11.5px] font-semibold', i === 0 ? 'bg-white/20 text-white' : 'bg-warm-100 text-warm-500')}>{c.count}</span>
          </span>
        ))}
      </div>

      {/* One shelf: the category's cards */}
      <div className="px-4 pb-[92px] pt-3 @lg:px-5">
        <div className="flex items-center justify-between">
          <span className="text-[16px] font-semibold">Milk & alt milk</span>
          <span className="inline-flex items-center text-[13px] font-medium text-warm-600">
            View all <ChevronRight className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-3 @md:grid-cols-3 @lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <div key={it.id} className={cn('min-w-0', i === 3 && 'hidden @lg:block', i === 2 && 'hidden @md:block')}>
              <div className="relative flex aspect-square items-center justify-center rounded-2xl" style={{ background: it.tint }}>
                <ProductTile art={it.art} size={86} tint="transparent" className="drop-shadow-[0_10px_12px_rgba(27,26,25,0.12)]" />
                <AddControl spot={`add-${it.id}`} qty={qty[it.id] || 0} press={animate && ((it.id === 'oat' && step === 1) || (it.id === 'whole' && step === 4) || (it.id === 'half' && step === 5))} />
              </div>
              <div className="mt-2 text-[14px] leading-tight">
                <span className="font-semibold tabular-nums">{money(it.price)}</span> <span className="text-[12px] text-warm-500">/ {it.unit}</span>
              </div>
              <div className="text-[12px] tabular-nums text-warm-500">{it.per}</div>
              <div className="mt-0.5 truncate text-[13px] font-semibold">{it.name}</div>
              <div className={cn('truncate text-[12px]', it.id === 'oat' ? 'font-medium text-warm-700' : 'text-warm-500')}>{it.line}</div>
            </div>
          ))}
        </div>
      </div>

      {/* The foot: the banner while the cart is empty, then the cart bar */}
      <div
        className={cn(
          'absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-2xl border border-warm-200 bg-white px-3.5 py-2.5 shadow-[0_14px_34px_-16px_rgba(27,26,25,0.4)] transition-[opacity,translate] duration-300',
          count === 0 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        )}
      >
        <Store className="h-4 w-4 shrink-0 text-warm-400" />
        <span className="min-w-0 flex-1 truncate text-[13px] text-warm-600">
          <span className="font-semibold text-warm-950">Order from {SELLER.name} on Fork.</span> Free for buyers.
        </span>
        <span className="hidden shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-white @md:inline" style={{ background: SELLER.brand }}>
          Become a customer
        </span>
      </div>
      <div
        className={cn(
          'absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-warm-200 bg-white py-2 pl-3 pr-2 shadow-[0_14px_34px_-16px_rgba(27,26,25,0.4)] transition-[opacity,translate] duration-300',
          count > 0 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        )}
      >
        <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-warm-950 px-1.5 text-[13px] font-bold tabular-nums text-white">{count || 1}</span>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="text-[14px] font-semibold">View cart</div>
          <div className="truncate text-[12.5px] tabular-nums text-warm-500">
            {money(subtotal)} before tax · {met ? <span className="font-medium text-ok-700">minimum met</span> : `${money(short)} to the minimum`}
          </div>
        </div>
        <span
          data-wb="checkout"
          className={cn('relative inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[13.5px] font-semibold text-white transition-opacity duration-300', met ? 'opacity-100' : 'opacity-40')}
          style={{ background: SELLER.brand }}
        >
          Checkout as guest
          <Press on={animate && step === 6} />
        </span>
      </div>

      {/* The item's window: Oat milk is sold in two pack sizes */}
      <div className={cn('pointer-events-none absolute inset-0 z-10 bg-warm-950/25 transition-opacity duration-300', windowOpen ? 'opacity-100' : 'opacity-0')} />
      <div
        className={cn(
          'pointer-events-none absolute left-1/2 top-1/2 z-20 w-[min(330px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 rounded-[22px] bg-white p-4 shadow-[0_30px_60px_-20px_rgba(27,26,25,0.55)] transition-[opacity,scale] duration-300',
          windowOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
        )}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl" style={{ background: ITEMS[0].tint }}>
            <ProductTile art="milk_carton" size={60} tint="transparent" />
          </span>
          <div className="min-w-0">
            <div className="text-[16px] font-semibold leading-tight">Oat milk, barista</div>
            <div className="mt-0.5 text-[13px] text-warm-500">#NR-204 · Northside Roasters</div>
          </div>
        </div>
        <div className="mt-3.5 text-[12.5px] font-medium text-warm-500">Pack size</div>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <span className="rounded-xl border-2 px-3 py-2" style={{ borderColor: SELLER.brand }}>
            <span className="block text-[13.5px] font-semibold">Case · 12 × 32 oz</span>
            <span className="block text-[12.5px] tabular-nums text-warm-600">{money(46.8)}</span>
            <span className="mt-1 inline-flex rounded-full bg-ok-50 px-1.5 text-[11.5px] font-semibold text-ok-700">Save 7%</span>
          </span>
          <span className="rounded-xl border border-warm-200 px-3 py-2">
            <span className="block text-[13.5px] font-semibold">Each · 32 oz</span>
            <span className="block text-[12.5px] tabular-nums text-warm-600">{money(4.2)}</span>
          </span>
        </div>
        <div className="mt-3.5 flex items-center gap-2.5">
          <span className="inline-flex h-10 items-center gap-3 rounded-full border border-warm-200 px-1.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-warm-100 text-warm-600">
              <Minus className="h-3.5 w-3.5" />
            </span>
            <span className="w-3 text-center text-[14px] font-semibold tabular-nums">{step >= 3 ? 2 : 1}</span>
            <span data-wb="qty-plus" className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-warm-100 text-warm-800">
              <Plus className="h-3.5 w-3.5" />
              <Press on={animate && step === 2} />
            </span>
          </span>
          <span data-wb="add-cart" className="relative inline-flex h-10 flex-1 items-center justify-center rounded-full text-[13.5px] font-semibold text-white" style={{ background: SELLER.brand }}>
            Add to cart · <span className="ml-1 tabular-nums">{money(step >= 3 ? 93.6 : 46.8)}</span>
            <Press on={animate && step === 3} />
          </span>
        </div>
      </div>

      {/* Checkout as guest: the order on the seller's colour */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-3 bottom-3 z-20 overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-20px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.08)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && checkout ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-6 opacity-0',
        )}
      >
        <div className="flex items-end justify-between gap-3 px-4 pb-3 pt-3.5 text-white" style={{ background: SELLER.brand }}>
          <div>
            <div className="truncate text-[12.5px] text-white/70">Pay {SELLER.name}</div>
            <div className="text-[24px] font-semibold leading-tight tabular-nums">{money(subtotal + DELIVERY + tax)}</div>
          </div>
          <div className="shrink-0 text-right text-[12.5px] text-white/80">
            4 items · minimum met
            <span className="block">Delivery {money(DELIVERY)} · tax {money(tax)}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] text-warm-500">Delivery</div>
            <div className="flex gap-1.5 pt-1">
              {['Thu 9', 'Fri 10', 'Sat 11'].map((d, i) => (
                <span key={d} className={cn('whitespace-nowrap rounded-full border px-2.5 py-1 text-[12.5px] font-medium', i === 0 ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200 text-warm-700', i === 2 && 'hidden @md:inline')}>
                  {d}
                </span>
              ))}
            </div>
          </div>
          <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-warm-950 px-4 text-[13.5px] font-semibold text-white">
            <Lock className="h-3.5 w-3.5" /> Pay by card
          </span>
        </div>
      </div>

      <Pointer at={cursor} />
    </div>
  )
}

/** The add control on a card: a round + until something is in the cart, then − n + on the seller's colour. */
function AddControl({ spot, qty, press }: { spot: string; qty: number; press: boolean }) {
  return (
    <span
      data-wb={spot}
      className="absolute bottom-2 right-2 inline-flex h-9 items-center justify-between rounded-full text-white shadow-[0_6px_14px_-6px_rgba(27,26,25,0.55)] transition-[width] duration-300"
      style={{ width: qty ? 92 : 36, background: SELLER.brand }}
    >
      {qty ? (
        <>
          <Minus className="ml-2.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
          <span className="text-[14px] font-semibold tabular-nums">{qty}</span>
          <Plus className="mr-2.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
        </>
      ) : (
        <Plus className="mx-auto h-4 w-4" strokeWidth={2.6} />
      )}
      <Press on={press} />
    </span>
  )
}

