'use client'

import { Briefcase, Check, Coffee, Copy, Link2, MapPin, Navigation, Phone as PhoneIcon, QrCode, Star, Wifi } from 'lucide-react'
import { useLayoutEffect, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Press, usePlayed } from './played'

/*
 * Locations → Guest pages, played (2026-12-07, the owner: the demos "look cheap and poor quality").
 * The list as the app has it since 2026-12-02 (frontend/src/pages/link/LinksPage.jsx): a row a
 * location's guest page with the QR codes that open it set in under it, each with its own address and
 * its opens in the last 7 days. Beside it (where there is room), Main St's guest page as the server
 * draws it: the logo, the name, the address that is the link to directions, the hours chip ("Open now ·
 * until 6 PM"), the "Rate us on Google" card (How was your visit? over five stars: the stars fill up to
 * the one pointed at and nothing is recorded, Google's form takes the stars), then rows with an icon
 * each: Call us, Wi-Fi (Show opens a window with the network, the password and Copy password), We're
 * hiring. A scan counts under the code that was scanned; a press is counted, never who pressed.
 *   1  someone scans the counter stand: 77 → 78 opens, and the page opens on their phone
 *   2  they tap the fifth star on Rate us on Google, which opens Google's own review form
 *   3  Wi-Fi: Show, then Copy password; the buttons' counts at the foot move with each press
 * Reduced motion: the counts after the run, still.
 */

const BRAND = '#1F6F5C'
const STEPS = 3
const DELAYS = [1400, 1900, 2000]

type Code = { name: string; addr: string; from: number; scan?: boolean }
const PAGES: { name: string; address: string; codes: Code[] }[] = [
  {
    name: 'Main St',
    address: '214 Main St',
    codes: [
      { name: 'Counter stand', addr: 'forkhr.com/q/k7m2qpx', from: 77, scan: true },
      { name: 'Instagram bio', addr: 'forkhr.com/l/hb3wd9e', from: 39 },
      { name: 'Receipt', addr: 'forkhr.com/q/r4vn8tq', from: 22 },
    ],
  },
  { name: 'Harbor St', address: '38 Harbor St', codes: [{ name: 'Window sticker', addr: 'forkhr.com/q/p2xs7ta', from: 24 }] },
]

function useWidth(ref: RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setWidth(el.offsetWidth)
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}

export default function LinksPreview({ className }: { className?: string }) {
  const { ref, step, animate } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })
  const width = useWidth(ref)
  const wide = width >= 500

  const scanned = step >= 1
  const rated = step >= 2
  const copied = step >= 3

  return (
    <div ref={ref} className={cn('relative overflow-hidden text-warm-950', className)}>
      <div className={cn('grid', wide && 'grid-cols-[minmax(0,1fr)_218px] gap-4 bg-[#FCFBFA] p-4')}>
        {/* The guest pages and their QR codes */}
        <div className={cn('min-w-0', wide && 'self-start overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(27,26,25,0.07)]')}>
          <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-3">
            <span className="text-[16px] font-semibold">Guest pages</span>
            <span className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full bg-warm-950 px-3 text-[12.5px] font-semibold text-white">
              <QrCode className="h-3.5 w-3.5" /> New QR code
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-warm-100 px-4 py-1.5 text-[12px] text-warm-500">
            <span>Page and its codes</span>
            <span>Opens · 7 days</span>
          </div>
          <div key={step === 0 ? 'fresh' : 'run'} className={cn(animate && step === 0 && 'pv-fade-in')}>
            {PAGES.map((page) => {
              const total = page.codes.reduce((s, c) => s + c.from + (c.scan && scanned ? 1 : 0), 0)
              const live = scanned && page.codes.some((c) => c.scan)
              return (
                <div key={page.name}>
                  <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-warm-100 text-warm-700">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold">{page.name}</span>
                      <span className="block truncate text-[12px] text-warm-500">
                        {page.codes.length} QR code{page.codes.length === 1 ? '' : 's'} · {page.address}
                      </span>
                    </span>
                    <span className={cn('shrink-0 text-[14px] font-semibold tabular-nums transition-colors duration-300', live ? 'text-forest-600' : 'text-warm-950')}>{total}</span>
                  </div>
                  {page.codes.map((c) => {
                    const count = c.from + (c.scan && scanned ? 1 : 0)
                    const lit = c.scan && step === 1 && animate
                    return (
                      <div key={c.name} className={cn('flex items-center gap-2.5 border-b border-warm-100 py-2 pl-7 pr-4 transition-colors duration-500', lit && 'bg-forest-50/70')}>
                        <span aria-hidden="true" className="-mt-3 h-4 w-2.5 shrink-0 rounded-bl-md border-b border-l border-warm-200" />
                        <span className={cn('inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-300', lit ? 'bg-forest-100 text-forest-700' : 'bg-warm-50 text-warm-500')}>
                          {c.addr.includes('/q/') ? <QrCode className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-medium">{c.name}</span>
                          <span className="block truncate text-[12px] text-warm-500">{lit ? 'Scanned just now' : c.addr}</span>
                        </span>
                        <span className={cn('shrink-0 text-[13px] tabular-nums', c.scan && scanned ? 'font-semibold text-forest-600' : 'text-warm-700')}>
                          <span key={count} className={cn('inline-block', lit && 'wb-land')}>
                            {count}
                          </span>
                        </span>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
          {/* What the page's buttons were pressed for */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 text-[12px] text-warm-500">
            <span className="font-medium text-warm-700">Pressed</span>
            <Pressed label="Rate us on Google" count={rated ? 16 : 15} live={animate && step === 2} />
            <Pressed label="Wi-Fi" count={copied ? 32 : 31} live={animate && step === 3} />
          </div>
        </div>

        {wide && (
          <div className="rounded-[34px] bg-warm-950 p-[5px] shadow-[0_28px_50px_-26px_rgba(27,26,25,0.7)]">
            <GuestPage step={step} animate={animate} />
          </div>
        )}
      </div>

      {animate && (
        <div className={cn('pointer-events-none absolute', wide ? 'bottom-[62px] left-[calc(50%-117px)]' : 'bottom-[50px] left-1/2')}>
          <Bar on={step === 1} className="pr-[18px]">
            <QrCode className="mr-2 h-4 w-4" />
            <span className="text-[13.5px] font-semibold">Counter stand scanned · 78 this week</span>
          </Bar>
          <Bar on={step === 2} className="pr-[18px]">
            <Star className="mr-2 h-4 w-4" />
            <span className="text-[13.5px] font-semibold">Off to Google’s review form</span>
          </Bar>
          <Bar on={step === 3} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[13.5px] font-semibold">Wi-Fi password copied</span>
          </Bar>
        </div>
      )}
    </div>
  )
}

function Pressed({ label, count, live }: { label: string; count: number; live: boolean }) {
  return (
    <span className="whitespace-nowrap">
      {label}{' '}
      <b className={cn('font-semibold tabular-nums transition-colors duration-300', live ? 'text-forest-600' : 'text-warm-950')}>
        <span key={count} className={cn('inline-block', live && 'wb-land')}>
          {count}
        </span>
      </b>
    </span>
  )
}

/** Main St's guest page on a visitor's phone, as the server draws it. */
function GuestPage({ step, animate }: { step: number; animate: boolean }) {
  const opened = step >= 1
  const wifi = step === 3
  return (
    <div className="relative h-full overflow-hidden rounded-[29px] bg-[#F6F6F7] px-3.5 pb-3.5 pt-4">
      <div key={opened ? 'open' : 'rest'} className={cn('flex flex-col items-center', animate && step === 1 && 'pv-fade-in')}>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: BRAND }}>
          <Coffee className="h-5 w-5" />
        </span>
        <div className="mt-2 text-[15px] font-semibold">Juniper Coffee</div>
        <div className="mt-0.5 flex items-center gap-1 text-[12px] text-warm-600">
          <Navigation className="h-3 w-3" style={{ color: BRAND }} /> 214 Main St
        </div>
        <span className="mt-2 inline-flex h-6 items-center gap-1.5 rounded-full bg-white px-2.5 text-[12px] text-warm-800 shadow-[0_0_0_1px_rgba(27,26,25,0.06)]">
          <span className="h-1.5 w-1.5 rounded-full bg-ok-500" /> Open now · until 6 PM
        </span>

        {/* Rate us on Google */}
        <div className="mt-3 w-full rounded-[20px] bg-white px-3 py-2.5 text-center shadow-[0_0_0_1px_rgba(27,26,25,0.06)]">
          <div className="text-[13px] font-semibold">How was your visit?</div>
          <div className="mt-1.5 flex justify-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="relative">
                <Star
                  className={cn('h-[22px] w-[22px] transition-colors duration-150', step === 2 ? 'fill-[#F5B301] text-[#F5B301]' : 'fill-transparent text-warm-300')}
                  style={{ transitionDelay: step === 2 ? `${300 + i * 130}ms` : '0ms' }}
                  strokeWidth={1.6}
                />
                {i === 4 && <Press on={animate && step === 2} delay={1000} />}
              </span>
            ))}
          </div>
          <div className="mt-1 text-[12px] text-warm-500">Rate us on Google</div>
        </div>

        {/* The page's buttons */}
        <div className="mt-2 w-full space-y-1.5">
          <PageRow icon={<PhoneIcon className="h-3.5 w-3.5" />} label="Call us" />
          <PageRow
            icon={<Wifi className="h-3.5 w-3.5" />}
            label="Wi-Fi"
            end={
              <span className="relative inline-flex h-6 items-center rounded-full bg-warm-100 px-2.5 text-[12px] font-semibold">
                Show
                <Press on={animate && step === 3} delay={200} />
              </span>
            }
          />
          <PageRow icon={<Briefcase className="h-3.5 w-3.5" />} label="We’re hiring" />
        </div>
        <div className="mt-2.5 text-[11.5px] text-warm-400">Made with Fork</div>
      </div>

      {/* The Wi-Fi window over the page */}
      <div className={cn('absolute inset-0 flex items-end bg-warm-950/30 transition-opacity duration-300', wifi ? 'opacity-100 delay-500' : 'pointer-events-none opacity-0')}>
        <div className={cn('w-full rounded-t-[22px] bg-white px-4 pb-4 pt-3.5 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]', wifi ? 'translate-y-0 delay-500' : 'translate-y-6')}>
          <div className="flex items-center gap-2 text-[14px] font-semibold">
            <Wifi className="h-4 w-4" style={{ color: BRAND }} /> Wi-Fi
          </div>
          <div className="mt-2 text-[12px] text-warm-500">Network</div>
          <div className="text-[13.5px] font-semibold">Juniper Guest</div>
          <div className="mt-1.5 text-[12px] text-warm-500">Password</div>
          <div className="text-[13.5px] font-semibold tabular-nums">latte-art-24</div>
          <span className="relative mt-3 flex h-9 items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold text-white" style={{ background: BRAND }}>
            {/* Copy, then Copied once pressed */}
            <span className={cn('inline-flex items-center gap-1.5 transition-opacity duration-200', wifi ? 'opacity-0 delay-[1600ms]' : 'opacity-100')}>
              <Copy className="h-3.5 w-3.5" /> Copy password
            </span>
            <span className={cn('absolute inline-flex items-center gap-1.5 transition-opacity duration-200', wifi ? 'opacity-100 delay-[1600ms]' : 'opacity-0')}>
              <Check className="h-3.5 w-3.5" strokeWidth={3} /> Copied
            </span>
            <Press on={animate && wifi} delay={1300} />
          </span>
        </div>
      </div>
    </div>
  )
}

function PageRow({ icon, label, end }: { icon: ReactNode; label: string; end?: ReactNode }) {
  return (
    <div className="flex h-11 items-center gap-2.5 rounded-[18px] bg-white pl-1.5 pr-2.5 shadow-[0_0_0_1px_rgba(27,26,25,0.06)]">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] bg-[#EAF2EF]" style={{ color: BRAND }}>
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">{label}</span>
      {end}
    </div>
  )
}
