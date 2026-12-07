'use client'

import { Camera, Check, ChevronDown, PenLine, Truck } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Face, Pointer, Press, ProductTile, StatusPill, nudge, usePlayed, type Art, type Point, type Tone } from './played'

/*
 * Blue Door Bakery's Friday route, played (2026-12-07, the owner: the demos "look cheap and poor
 * quality"). The route page (Sales & fulfillment → Routes): the map beside its stops in the order
 * Fork put them, each stop's sequence badge, status pill and ETA. The driver works it from the app:
 *   1    Andre presses Start route on the phone: the route is In progress, the van heads to stop 1
 *   2–4  at Corner Café: Arrived, a photo of the crates at the door, Dana's signature, Delivered
 *   5    back on the web the stop reads Delivered 6:40 AM and the van heads on to Elm Street Deli
 *   6–7  the manager opens the stop and its proof of delivery: the photo and the signature
 * Same story as the /sales page: Corner Café (not on Fork) gets its 30 baguettes at 6:40 AM on
 * Fri, Sep 26, and "The photo and the signature are on the order".
 */

const W = 320
const H = 300
const DEPOT = { x: 40, y: 262 }
type Stop = { name: string; address: string; load: string; eta: string; art: Art; tint: string; x: number; y: number }
const STOPS: Stop[] = [
  { name: 'Corner Café', address: '214 Main St', load: '30 baguettes · 3 crates', eta: '6:40 AM', art: 'hot_beverage', tint: '#FCEBDD', x: 96, y: 120 },
  { name: 'Elm Street Deli', address: '88 Elm St', load: '24 rolls · 2 crates', eta: '7:05 AM', art: 'sandwich', tint: '#F4EBD9', x: 190, y: 70 },
  { name: 'Pine & Pour', address: '410 Pine St', load: '2 crates', eta: '7:30 AM', art: 'cup_white', tint: '#EAF1FB', x: 250, y: 170 },
  { name: 'Harbor Market', address: '12 Harbor Rd', load: '4 crates', eta: '7:55 AM', art: 'shopping_bags', tint: '#EAF3EA', x: 282, y: 252 },
]
const ROAD = `M ${DEPOT.x} ${DEPOT.y} C 50 200, 66 150, ${STOPS[0].x} ${STOPS[0].y} S 160 70, ${STOPS[1].x} ${STOPS[1].y} S 246 120, ${STOPS[2].x} ${STOPS[2].y} S 270 236, ${STOPS[3].x} ${STOPS[3].y}`
// Where the van is once Corner Café is done: on its way to Elm Street Deli
const ON_WAY = { x: 143, y: 86 }

const STEPS = 7
const DELAYS = [1400, 1200, 1100, 1300, 1500, 1000, 1300]

export default function RoutePreview({ className }: { className?: string }) {
  const { ref, step, animate, at } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })

  const started = step >= 2
  const delivered = step >= 5
  const phoneOn = step >= 1 && step <= 4
  const open = step >= 6
  const proof = step >= 7
  const van = !started ? DEPOT : delivered ? ON_WAY : STOPS[0]

  const status: { tone: Tone; words: string } = started ? { tone: 'brand', words: 'In progress' } : { tone: 'neutral', words: 'Planned' }
  const stopState = (i: number): { tone: Tone; words: string; done?: boolean; next?: boolean } => {
    if (i === 0 && delivered) return { tone: 'ok', words: 'Delivered', done: true }
    if ((i === 0 && started) || (i === 1 && delivered)) return { tone: 'brand', words: 'On the way', next: true }
    return { tone: 'neutral', words: 'Planned' }
  }

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: at('stop-0', 0.55, 0.4),
    6: at('view-proof', 0.6),
    7: nudge(at('view-proof', 0.6), 40, 28),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* The route's header */}
      <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[17px] font-semibold">Fri, Sep 26</span>
            <StatusPill tone={status.tone}>{status.words}</StatusPill>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 truncate text-[12.5px] text-warm-500">
            <Truck className="h-3.5 w-3.5" /> Van 1 · 4 stops · 14.2 mi
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-[13px] font-medium">
          <Face who="andre" size={30} />
          <span className="hidden @md:inline">Andre</span>
        </span>
      </div>

      <div className="grid @lg:grid-cols-[minmax(0,1fr)_236px]">
        {/* The map, the road Fork planned, the van */}
        <div className="relative border-b border-warm-100 bg-[#EEF0EB] @lg:border-b-0 @lg:border-r">
          <div className="relative">
            <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden="true">
              <rect width={W} height={H} fill="#EEF0EB" />
              <path d="M0 214 C 50 206, 96 252, 150 300 L 0 300 Z" fill="#D6E6F2" />
              <rect x="232" y="88" width="64" height="58" rx="8" fill="#DCE9D4" />
              <rect x="14" y="14" width="44" height="40" rx="6" fill="#DCE9D4" />
              <rect x="164" y="196" width="44" height="40" rx="6" fill="#DCE9D4" />
              <g stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round">
                <path d="M0 70 H320" />
                <path d="M0 170 H320" />
                <path d="M0 250 H320" />
                <path d="M70 0 V300" />
                <path d="M150 0 V300" />
                <path d="M220 0 V300" />
                <path d="M272 0 V300" />
              </g>
              {/* The road Fork planned, then the part already driven */}
              <path d={ROAD} fill="none" stroke="#3B82F6" strokeOpacity="0.28" strokeWidth="5" strokeLinecap="round" />
              <path d={ROAD} fill="none" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" pathLength={100} strokeDasharray="100" style={{ strokeDashoffset: delivered ? 55 : started ? 67 : 100, transition: 'stroke-dashoffset 1.1s ease-in-out' }} />
              <rect x={DEPOT.x - 9} y={DEPOT.y - 9} width="18" height="18" rx="5" fill="#1B1A19" />
              <path d={`M ${DEPOT.x - 4} ${DEPOT.y + 1} l 4 -4 l 4 4 v 4 h -8 Z`} fill="#fff" />
              {STOPS.map((s, i) => {
                const st = stopState(i)
                return (
                  <g key={s.name}>
                    <circle cx={s.x} cy={s.y} r="12" fill={st.done ? '#10B981' : '#fff'} stroke={st.done ? '#10B981' : '#3B82F6'} strokeWidth="2.5" style={{ transition: 'fill .3s, stroke .3s' }} />
                    {st.done ? (
                      <path d={`M ${s.x - 5} ${s.y} l 3.5 3.5 l 6.5 -7`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <text x={s.x} y={s.y + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1D4ED8">
                        {i + 1}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
            {/* The van */}
            <span
              className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-[130%] items-center justify-center rounded-full bg-warm-950 text-white shadow-[0_8px_16px_-6px_rgba(27,26,25,0.6)] ring-2 ring-white transition-[left,top] duration-[1100ms] ease-in-out"
              style={{ left: `${(van.x / W) * 100}%`, top: `${(van.y / H) * 100}%` }}
            >
              <Truck className="h-4 w-4" />
            </span>
          </div>

          {/* Proof of delivery, opened from the stop */}
          <div
            className={cn(
              'pointer-events-none absolute left-1/2 top-1/2 z-10 w-[min(270px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 rounded-[20px] bg-white p-3.5 shadow-[0_28px_56px_-20px_rgba(27,26,25,0.55),0_0_0_1px_rgba(27,26,25,0.08)] transition-[opacity,scale] duration-300',
              animate && proof ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
            )}
          >
            <div className="text-[14px] font-semibold">Proof of delivery</div>
            <div className="text-[12.5px] text-warm-500">Corner Café · Delivered 6:40 AM</div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <DoorPhoto />
              <Signature on={proof} />
            </div>
            <div className="mt-2 text-[12.5px] text-warm-600">Signed by Dana Lee</div>
          </div>
        </div>

        {/* The stops, in the order Fork put them */}
        <div>
          <div className="px-4 pb-1.5 pt-3 text-[15px] font-semibold">Stops</div>
          {STOPS.map((s, i) => {
            const st = stopState(i)
            const isOpen = i === 0 && open
            return (
              <div key={s.name} data-wb={`stop-${i}`} className={cn('border-t border-warm-100 px-4 py-2.5 transition-colors duration-300', isOpen && 'bg-warm-50', i === 3 && 'hidden @lg:block')}>
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-colors duration-300',
                      st.done ? 'bg-ok-500 text-white' : st.next ? 'bg-forest-600 text-white' : 'bg-forest-50 text-forest-700',
                    )}
                  >
                    {st.done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] font-semibold">{s.name}</div>
                    <div className="flex items-center gap-1.5 truncate text-[12.5px] text-warm-500">
                      <StatusPill tone={st.tone} className="h-5 px-1.5 text-[11.5px]">
                        {st.words}
                      </StatusPill>
                      {st.done ? '6:40 AM' : s.eta}
                    </div>
                  </div>
                  {i === 0 && <ChevronDown className={cn('h-4 w-4 shrink-0 text-warm-400 transition-transform duration-300', isOpen && 'rotate-180')} />}
                </div>
                {i === 0 && (
                  <div className={cn('grid transition-[grid-template-rows,opacity] duration-300', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-2 pl-[38px] pt-2 text-[12.5px] text-warm-600">
                        <ProductTile art="baguette_bread" size={26} tint="#F4EBD9" className="rounded-md" />
                        {s.load}
                      </div>
                      <div className="pl-[38px] pt-2">
                        <span data-wb="view-proof" className="relative inline-flex h-8 items-center rounded-full border border-warm-200 bg-white px-3 text-[12.5px] font-semibold">
                          View proof
                          <Press on={animate && step === 6} />
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Andre's phone: the driver's app works the stop */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-3 left-3 z-20 w-[184px] @lg:left-auto @lg:right-[248px] rounded-[28px] bg-warm-950 p-[6px] shadow-[0_30px_60px_-24px_rgba(27,26,25,0.7)] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          animate && phoneOn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-[22px] bg-white px-3.5 pb-3.5 pt-3">
          <div className="flex items-center justify-between text-[11.5px] text-warm-500">
            <span>Andre’s phone</span>
            <span className="tabular-nums">{step >= 4 ? '6:40 AM' : step >= 2 ? '6:38 AM' : '6:12 AM'}</span>
          </div>
          <div className="mt-2 text-[11.5px] font-medium text-warm-500">{step >= 2 ? 'Stop 1 of 4' : 'Your route · 4 stops'}</div>
          <div className="text-[15px] font-semibold leading-tight">Corner Café</div>
          <div className="text-[12px] text-warm-500">214 Main St</div>
          <div className="mt-2 flex items-center gap-2 text-[12.5px]">
            <ProductTile art="baguette_bread" size={30} tint="#F4EBD9" className="rounded-lg" />
            <span className="leading-tight">30 baguettes<span className="block text-[12px] text-warm-500">3 crates</span></span>
          </div>

          {/* What the stop asks for next */}
          <div className="relative mt-3 h-[86px]">
            <PhoneStep on={step === 1}>
              <PhoneButton press={animate && step === 1}>Start route</PhoneButton>
            </PhoneStep>
            <PhoneStep on={step === 2}>
              <PhoneButton press={animate && step === 2}>Arrived</PhoneButton>
            </PhoneStep>
            <PhoneStep on={step === 3}>
              <div className="flex items-center gap-2">
                <span className="h-[52px] w-[66px] shrink-0 overflow-hidden rounded-lg">
                  <DoorPhoto small />
                </span>
                <span className="relative inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-warm-200 text-[12.5px] font-semibold">
                  <Camera className="h-3.5 w-3.5" /> Photo
                  <Press on={animate && step === 3} delay={200} />
                </span>
              </div>
            </PhoneStep>
            <PhoneStep on={step === 4}>
              <div className="h-[40px] rounded-lg border border-dashed border-warm-300 px-1">
                <Signature on={step === 4} bare />
              </div>
              <PhoneButton press={animate && step === 4} tone="ok" className="mt-2 h-9">
                <Check className="mr-1 h-4 w-4" strokeWidth={2.6} /> Delivered
              </PhoneButton>
            </PhoneStep>
          </div>
        </div>
      </div>

      {/* What the press led to */}
      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={step === 5} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Corner Café delivered · photo and signature on the order</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}

function PhoneStep({ on, children }: { on: boolean; children: ReactNode }) {
  return <div className={cn('absolute inset-x-0 bottom-0 transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0')}>{children}</div>
}

function PhoneButton({ children, press, tone = 'ink', className }: { children: ReactNode; press: boolean; tone?: 'ink' | 'ok'; className?: string }) {
  return (
    <span className={cn('relative flex h-10 items-center justify-center rounded-full text-[13.5px] font-semibold text-white', tone === 'ok' ? 'bg-ok-600' : 'bg-warm-950', className)}>
      {children}
      <Press on={press} />
    </span>
  )
}

/** The driver's photo: the crates at Corner Café's door. */
function DoorPhoto({ small = false }: { small?: boolean }) {
  return (
    <span className={cn('relative flex items-end justify-center overflow-hidden rounded-lg bg-linear-to-b from-[#C9B79C] to-[#8E7A60]', small ? 'h-full w-full' : 'h-[76px]')}>
      <span className="absolute inset-x-[18%] top-[8%] bottom-[30%] rounded-t-md bg-[#5E4B3A]" />
      <span className="absolute left-[44%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#E8C46B]" />
      <span className="absolute inset-x-0 bottom-0 h-[30%] bg-[#A69A8A]" />
      <span className="relative mb-[8%] flex items-end gap-0.5">
        <ProductTile art="baguette_bread" size={small ? 24 : 34} tint="#D9C29C" className="rounded-md" />
        <ProductTile art="bread" size={small ? 20 : 28} tint="#D9C29C" className="rounded-md" />
      </span>
      <Camera className="absolute right-1 top-1 h-3 w-3 text-white/80" />
    </span>
  )
}

/** Dana's signature, written as it plays. */
function Signature({ on, bare = false }: { on: boolean; bare?: boolean }) {
  return (
    <span className={cn('flex flex-col justify-center', bare ? 'h-full' : 'h-[76px] rounded-lg border border-warm-200 px-2')}>
      <svg viewBox="0 0 120 40" className="h-full w-full" aria-hidden="true">
        <path
          d="M6 28 C 14 6, 20 6, 22 22 S 30 34, 36 18 S 46 6, 48 24 S 58 32, 64 16 S 78 10, 80 24 S 92 30, 100 14 L 114 12"
          fill="none"
          stroke="#1B1A19"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray="100"
          style={{ strokeDashoffset: on ? 0 : 100, transition: on ? 'stroke-dashoffset 1s ease-out .15s' : 'none' }}
        />
      </svg>
      {!bare && (
        <span className="-mt-1 flex items-center gap-1 text-[11px] text-warm-500">
          <PenLine className="h-3 w-3" /> Dana Lee
        </span>
      )}
    </span>
  )
}
