'use client'

import { ArrowUp, BadgeCheck, Check, FileText, Hash, Mail, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Face, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Art, type Person, type Point } from './played'

/*
 * One conversation with a business that isn't on Fork, played (2026-12-07, the owner: the demos "look
 * cheap and poor quality"). The app's Messages page: one list where a vendor's thread sits beside the
 * team's, and the thread with the order's card in it.
 *   1    the pointer goes to the box and a message is typed
 *   2    Send: it goes out as an email, so the bubble is green and says Emailed (the app colours an
 *        own bubble by how it travelled: blue on Fork, green as an email)
 *   3    their reply comes back into the thread, with the file they attached, "Via email"
 * `role` is who the other side is to you: a vendor (a café's thread with Bluebird Dairy) or a customer
 * (a bakery's thread with Corner Café). The list leans on the app's rule: newest first whatever the
 * kind, the verified tick for a business that claimed its account.
 */

type Row = { key: string; name: string; preview: string; time: string; who?: Person; art?: Art; tint?: string; channel?: boolean; verified?: boolean }

const SIDES = {
  vendor: {
    name: 'Bluebird Dairy',
    art: 'milk_carton' as Art,
    tint: '#E3EEFF',
    email: 'orders@bluebirddairy.com',
    day: 'Mon, Dec 7',
    earlier: 'Got order #1049, thanks. On the truck Thursday 6:30 AM.',
    earlierAt: '4:12 PM',
    ask: 'Can you add 6 more gallons of whole milk to Thursday? We’re catering an event.',
    reply: 'Done, 14 gallons on Thursday’s truck, same time. Updated invoice attached.',
    file: 'INV-2041.pdf',
    card: { title: 'Order #1049', sub: 'Thu, Dec 10 · 4 items · $155.05', status: 'Submitted', arts: ['glass_of_milk', 'milk_carton', 'egg', 'butter'] as Art[] },
    others: [
      { key: 'northside', name: 'Northside Roasters', preview: 'Order #1046 is confirmed', time: '8:02 AM', art: 'coffee_beans', tint: '#F3E6D8', verified: true },
      { key: 'maya', name: 'Maya Chen', preview: 'I can cover Saturday', time: '7:48 AM', who: 'maya' },
      { key: 'openers', name: 'Openers', preview: 'Pastry case is full', time: '7:31 AM', channel: true },
    ] as Row[],
  },
  customer: {
    name: 'Corner Café',
    art: 'cup_paper' as Art,
    tint: '#FCE9DA',
    email: 'hello@cornercafe.com',
    day: 'Tue, Dec 8',
    earlier: 'Same as last Friday please, and thank you for the rye!',
    earlierAt: '3:40 PM',
    ask: 'Morning! Your Friday order is confirmed. Anything to add before the 4 PM cutoff?',
    reply: 'Yes please, 12 more baguettes. And can you send the invoice to accounts@ this time?',
    file: null,
    card: { title: 'Order S-2088', sub: 'Fri, Dec 11 · 3 items · $228.00', status: 'Confirmed', arts: ['bread', 'croissant', 'baguette_bread'] as Art[] },
    others: [
      { key: 'harbor', name: 'Harbor Bistro', preview: 'See you Friday', time: '8:10 AM', art: 'shopping_bags', tint: '#E6F4EA', verified: true },
      { key: 'sam', name: 'Sam Ortiz', preview: 'Van is loaded', time: '7:52 AM', who: 'sam' },
      { key: 'bakers', name: 'Bakers', preview: 'Sourdough is out of the oven', time: '6:15 AM', channel: true },
    ] as Row[],
  },
}

const STEPS = 3
const DELAYS = [0, 1700, 1800]

/** The message typed into the box a few letters at a time, while `on`. */
function useTyped(text: string, on: boolean, ms = 1000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!on) {
      setCount(0)
      return
    }
    const started = Date.now() + 500
    const id = setInterval(() => {
      const t = Date.now() - started
      setCount(t <= 0 ? 0 : Math.min(text.length, Math.round((t / ms) * text.length)))
    }, 30)
    return () => clearInterval(id)
  }, [text, on, ms])
  return text.slice(0, count)
}

export default function VendorChatPreview({ className, role = 'vendor' }: { className?: string; role?: 'vendor' | 'customer' }) {
  const s = SIDES[role]
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2800 })
  const typing = animate && step === 1
  const typed = useTyped(s.ask, typing)
  const sent = step >= 2
  const replied = step >= 3

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('send'),
    2: nudge(at('send'), -46, -30),
    3: nudge(at('send'), -46, -30),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  const self: Row = { key: 'self', name: s.name, preview: replied ? s.reply : sent ? `You: ${s.ask}` : `${s.card.title} was emailed`, time: replied ? '8:19 AM' : sent ? '8:12 AM' : 'Mon', art: s.art, tint: s.tint }
  const rows = sent ? [self, ...s.others] : [...s.others.slice(0, 1), self, ...s.others.slice(1)]

  return (
    <div ref={ref} className={cn('relative grid h-[452px] grid-rows-[minmax(0,1fr)] text-warm-950 @[34rem]:grid-cols-[208px_minmax(0,1fr)]', className)}>
      {/* The one list: vendors, customers and the team together */}
      <div className="hidden min-h-0 min-w-0 overflow-hidden border-r border-warm-100 bg-[#FCFBFA] @[34rem]:block">
        <div className="px-3.5 pb-2 pt-3.5 text-[15px] font-semibold">Messages</div>
        <div className="mx-3 mb-2 flex h-8 items-center gap-1.5 rounded-full bg-warm-100 px-3 text-[12.5px] text-warm-400">
          <Search className="h-3.5 w-3.5" /> Search
        </div>
        {rows.map((r) => (
          <div key={r.key} className={cn('mx-1.5 flex items-center gap-2.5 rounded-xl px-2 py-2 transition-colors duration-300', r.key === 'self' && 'bg-warm-100')}>
            {r.who ? (
              <Face who={r.who} size={34} />
            ) : r.channel ? (
              <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-warm-200 text-warm-600">
                <Hash className="h-4 w-4" />
              </span>
            ) : (
              <ProductTile art={r.art ?? 'paper_bag'} size={34} tint={r.tint} className="rounded-[10px]" />
            )}
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1">
                <span className="truncate text-[13px] font-semibold">{r.name}</span>
                {r.verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 fill-forest-500 text-white" />}
                <span className="ml-auto shrink-0 text-[11.5px] text-warm-400">{r.time}</span>
              </span>
              <span key={r.preview} className={cn('block truncate text-[12px] text-warm-500', r.key === 'self' && sent && 'pv-fade-in')}>
                {r.preview}
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* The thread */}
      <div className="flex min-h-0 min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-3">
          <ProductTile art={s.art} size={36} tint={s.tint} className="rounded-[10px]" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[14.5px] font-semibold">{s.name}</div>
            <div className="flex items-center gap-1 truncate text-[12px] text-warm-500">
              <Mail className="h-3.5 w-3.5 shrink-0" /> Not on Fork · emails {s.email}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 py-3">
          {/* Earlier in the thread */}
          <div className="self-center text-[11.5px] text-warm-400">{s.day}</div>
          <div className="flex items-end gap-2">
            <ProductTile art={s.art} size={26} tint={s.tint} className="rounded-lg" />
            <div className="max-w-[82%]">
              <div className="rounded-[18px] rounded-bl-md bg-warm-100 px-3.5 py-2 text-[13px] leading-snug">{s.earlier}</div>
              <div className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-warm-400">
                <Mail className="h-3 w-3" /> Via email · {s.earlierAt}
              </div>
            </div>
          </div>
          <div className="self-center text-[11.5px] text-warm-400">Today</div>

          {/* The order's card, as the thread holds it */}
          <div className="rounded-2xl border border-warm-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-semibold">{s.card.title}</span>
              <StatusPill tone="brand" className="h-5 px-1.5 text-[11px]">
                {s.card.status}
              </StatusPill>
              <span className="ml-auto text-[12px] font-semibold text-forest-600">Open order</span>
            </div>
            <div className="mt-0.5 text-[12px] text-warm-500">{s.card.sub}</div>
            <div className="mt-2 flex gap-1.5">
              {s.card.arts.map((a) => (
                <ProductTile key={a} art={a} size={32} />
              ))}
            </div>
          </div>

          {/* Yours, as an email */}
          {sent && (
            <div key="ask" className={cn('flex flex-col items-end', animate && step === 2 && 'pv-msg-in')}>
              <div className="max-w-[86%] rounded-[18px] rounded-br-md bg-[#30B158] px-3.5 py-2 text-[13px] leading-snug text-white">{s.ask}</div>
              <div className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-warm-400">
                <Check className="h-3 w-3 text-[#30B158]" strokeWidth={3} /> Emailed
              </div>
            </div>
          )}

          {/* Theirs, back from the email */}
          {replied && (
            <div key="reply" className={cn('flex items-end gap-2', animate && step === 3 && 'pv-msg-in')}>
              <ProductTile art={s.art} size={26} tint={s.tint} className="rounded-lg" />
              <div className="max-w-[82%]">
                <div className="rounded-[18px] rounded-bl-md bg-warm-100 px-3.5 py-2 text-[13px] leading-snug">
                  {s.reply}
                  {s.file && (
                    <span className="mt-2 flex w-fit items-center gap-2 rounded-xl bg-white px-2.5 py-1.5 text-[12px]">
                      <FileText className="h-4 w-4 text-bad-600" />
                      <span className="font-medium">{s.file}</span>
                      <span className="text-warm-400">42 KB</span>
                    </span>
                  )}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-warm-400">
                  <Mail className="h-3 w-3" /> Via email · 8:19 AM
                </div>
              </div>
            </div>
          )}
        </div>

        {/* The box */}
        <div className="flex items-center gap-2 border-t border-warm-100 px-3 py-2.5">
          <div className={cn('flex min-h-10 min-w-0 flex-1 items-center rounded-[20px] border px-3.5 py-2 text-[13px] leading-snug', typing ? 'border-warm-400' : 'border-warm-200')}>
            {typing && typed ? (
              <span className="line-clamp-2">
                {typed}
                <span className="pv-caret" />
              </span>
            ) : (
              <span className="truncate text-warm-400">Message {s.name} · goes out as an email</span>
            )}
          </div>
          <span
            data-wb="send"
            className={cn('relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200', typing && typed.length > 8 ? 'bg-warm-950 text-white' : 'bg-warm-100 text-warm-400')}
          >
            <ArrowUp className="h-4.5 w-4.5" strokeWidth={2.4} />
            <Press on={animate && step === 1} delay={1550} />
          </span>
        </div>
      </div>

      <Pointer at={cursor} />
    </div>
  )
}
