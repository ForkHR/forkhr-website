'use client'

import { Check, CreditCard, FileText, Landmark, Mail, QrCode } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bar, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Art, type Point, type Tone } from './played'

/*
 * Getting paid for a delivered order, played (2026-12-07, the owner: the demos "look cheap and poor
 * quality"). The seller's order page with its lines at the customer's own prices, then the invoice.
 *   1–2  Create invoice: the invoice's terms, where it goes and how it is paid
 *   3    Send: emailed with a pay link, the PDF carries a QR code
 *   4    the customer opens the link and pays by bank transfer (a finger's tap on their screen)
 *   5    the order reads Paid; the money goes to the seller's own Stripe account, which pays out to
 *        their bank, less Stripe's fee and Fork's 1%
 * `variant`: `order` (Blue Door Bakery's Friday order for Corner Café, $228.00, the /sales story:
 * invoiced Monday, paid Tuesday 9:40 AM by bank transfer, paid out Thursday) or `service` (a month of
 * a refrigeration company's calls for Harbor Market on one invoice).
 */

type Line = { art: Art; title: string; detail: string; mid: string; amount: number }
const VARIANTS = {
  order: {
    art: 'cup_paper' as Art,
    tint: '#FCE9DA',
    customer: 'Corner Café',
    title: 'Order S-2088',
    sub: 'Delivered Fri, Dec 11 · Corner Café’s price list',
    before: 'Delivered',
    cols: ['Item', 'Qty', 'Amount'],
    lines: [
      { art: 'bread', title: 'Sourdough loaf', detail: '$3.40', mid: '24', amount: 81.6 },
      { art: 'croissant', title: 'Butter croissant', detail: '$1.90', mid: '36', amount: 68.4 },
      { art: 'baguette_bread', title: 'Baguette', detail: '$2.60', mid: '30', amount: 78 },
    ] as Line[],
    extra: ['Delivery', 'Free over $150'],
    invoice: 'INV-2088',
    terms: 'Net 7 · due Mon, Dec 21',
    to: 'accounts@cornercafe.com',
    seller: 'Blue Door Bakery',
    paidOn: 'Tue 9:40 AM',
    payout: 'Thursday',
    note: 'Corner Café isn’t on Fork and needs no account: the invoice goes by email with a pay link.',
  },
  service: {
    art: 'shopping_bags' as Art,
    tint: '#E6F4EA',
    customer: 'Harbor Market',
    title: 'Three service calls',
    sub: 'Finished in November · one invoice for the month',
    before: 'Completed',
    cols: ['Service call', 'Date', 'Amount'],
    lines: [
      { art: 'thermometer', title: 'Walk-in cooler repair', detail: '#SR-1051', mid: 'Nov 4', amount: 328 },
      { art: 'ice', title: 'Ice machine descale', detail: '#SR-1058', mid: 'Nov 12', amount: 180 },
      { art: 'wrench', title: 'Coil cleaning', detail: '#SR-1063', mid: 'Nov 20', amount: 240 },
    ] as Line[],
    extra: ['Work reports', 'On the PDF, one a call'],
    invoice: 'INV-3110',
    terms: 'Net 15 · due Wed, Dec 16',
    to: 'ap@harbormarket.com',
    seller: 'Polar Refrigeration',
    paidOn: 'Thu 11:05 AM',
    payout: 'Monday',
    note: 'One invoice for the month, by email with a pay link. Paying it needs no account.',
  },
}

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const STEPS = 5
const DELAYS = [0, 1300, 1400, 1900, 1700]

export default function InvoicePreview({ variant = 'order', className }: { variant?: keyof typeof VARIANTS; className?: string }) {
  const v = VARIANTS[variant]
  const total = v.lines.reduce((s, l) => s + l.amount, 0)
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2800 })

  const drafted = step >= 2
  const sent = step >= 3
  const paying = animate && step === 4
  const paid = step >= 5
  const pill: { tone: Tone; words: string } = paid ? { tone: 'ok', words: 'Paid' } : sent ? { tone: 'brand', words: 'Invoiced' } : { tone: 'neutral', words: v.before }

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('create'),
    2: at('send'),
    3: nudge(at('send'), -70, 36),
    4: null,
    5: null,
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The order (or the month), its customer and where it stands */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <ProductTile art={v.art} size={40} tint={v.tint} className="rounded-[11px]" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[16px] font-semibold">
            {v.title} <span className="font-normal text-warm-400">·</span> {v.customer}
          </div>
          <div className="truncate text-[12.5px] text-warm-500">{v.sub}</div>
        </div>
        <StatusPill tone={pill.tone}>{pill.words}</StatusPill>
      </div>

      {/* Lines */}
      <div className="px-5 pt-2">
        <div className="grid grid-cols-[minmax(0,1fr)_52px_76px] gap-x-2 py-1.5 text-[12px] text-warm-500">
          <span>{v.cols[0]}</span>
          <span className="text-right">{v.cols[1]}</span>
          <span className="text-right">{v.cols[2]}</span>
        </div>
        {v.lines.map((l) => (
          <div key={l.title} className="grid grid-cols-[minmax(0,1fr)_52px_76px] items-center gap-x-2 border-t border-warm-100 py-2">
            <span className="flex min-w-0 items-center gap-2.5">
              <ProductTile art={l.art} size={34} />
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-semibold">{l.title}</span>
                <span className="block truncate text-[12px] text-warm-500">{l.detail}</span>
              </span>
            </span>
            <span className="text-right text-[13px] tabular-nums text-warm-600">{l.mid}</span>
            <span className="text-right text-[13.5px] font-semibold tabular-nums">{money(l.amount)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-warm-100 py-2 text-[12.5px] text-warm-500">
          <span>{v.extra[0]}</span>
          <span>{v.extra[1]}</span>
        </div>
        <div className="flex items-baseline justify-between pb-3 text-[15px] font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{money(total)}</span>
        </div>
      </div>

      {/* The foot: Create invoice, then the invoice, then where the money stands */}
      <div className="relative min-h-[118px] border-t border-warm-100 bg-[#FCFBFA] px-5 py-3.5">
        {/* Before the invoice */}
        <div className={cn('flex items-center gap-3 transition-opacity duration-300', drafted ? 'pointer-events-none absolute inset-x-5 top-3.5 opacity-0' : 'opacity-100')}>
          <span className="min-w-0 flex-1 text-[12.5px] leading-snug text-warm-500">
            {v.note}
          </span>
          <span data-wb="create" className="relative inline-flex h-10 shrink-0 items-center rounded-full bg-warm-950 px-4 text-[13.5px] font-semibold text-white">
            Create invoice
            <Press on={animate && step === 1} />
          </span>
        </div>

        {/* The invoice */}
        {drafted && (
          <div key="invoice" className={cn('flex items-start gap-3', animate && step === 2 && 'pv-fade-in')}>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-white text-warm-600 ring-1 ring-warm-200">
              <FileText className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold">
                Invoice {v.invoice} · {v.terms}
              </span>
              {paid ? (
                <span key="paid" className="pv-fade-in block text-[12.5px] leading-snug text-warm-600">
                  <span className="inline-flex items-center gap-1 font-medium text-ok-700">
                    <Landmark className="h-3.5 w-3.5" /> Paid by bank transfer · {v.paidOn}
                  </span>
                  <span className="block truncate text-warm-500">To your bank {v.payout}, less Stripe’s fee and Fork’s 1%</span>
                </span>
              ) : (
                <span className="block text-[12.5px] leading-snug text-warm-500">
                  <span className="flex items-center gap-1 truncate">
                    <Mail className="h-3.5 w-3.5 shrink-0" /> {sent ? 'Emailed to' : 'Email to'} {v.to}
                  </span>
                  <span className="flex items-center gap-1 truncate">
                    <QrCode className="h-3.5 w-3.5 shrink-0" /> Pay link, and a QR code on the PDF
                  </span>
                </span>
              )}
            </span>
            {!sent && (
              <span data-wb="send" className="relative inline-flex h-10 shrink-0 items-center rounded-full bg-warm-950 px-4 text-[13.5px] font-semibold text-white">
                Send
                <Press on={animate && step === 2} />
              </span>
            )}
          </div>
        )}
      </div>

      {/* The customer's side of the link: their own screen, paid with a tap */}
      <div
        className={cn(
          'pointer-events-none absolute right-4 top-[54px] z-20 w-[226px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          paying ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
      >
        <div className="mb-1.5 pl-1 text-[11.5px] font-semibold text-warm-600">{v.customer} opens the link</div>
        <div className="rounded-[20px] bg-white p-3.5 shadow-[0_28px_56px_-22px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.08)]">
          <div className="text-[12px] text-warm-500">{v.seller}</div>
          <div className="text-[13.5px] font-semibold">Invoice {v.invoice}</div>
          <div className="mt-1.5 text-[24px] font-semibold tabular-nums">{money(total)}</div>
          <div className="text-[12px] text-warm-500">{v.terms.split(' · ')[1]}</div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-warm-200 text-[12.5px] text-warm-600">
              <CreditCard className="h-3.5 w-3.5" /> Card
            </span>
            <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-warm-950 text-[12.5px] font-semibold">
              <Landmark className="h-3.5 w-3.5" /> Bank
            </span>
          </div>
          <div className="relative mt-2 flex h-10 items-center justify-center rounded-full bg-warm-950 text-[13.5px] font-semibold text-white">
            Pay {money(total)}
            <Press on={paying} delay={1000} />
          </div>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-[214px] left-1/2">
          <Bar on={step === 3} className="pr-[18px]">
            <Mail className="mr-2 h-4 w-4" />
            <span className="text-[14px] font-semibold">Invoice emailed to {v.customer}</span>
          </Bar>
          <Bar on={paid} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Paid. {money(total)} on its way to your bank</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}
