'use client'

import Image from 'next/image'
import { MousePointer2 } from 'lucide-react'
import { useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '@/lib/utils'
import { useInView, usePrefersReducedMotion, useSequence } from './useSequence'

/*
 * The kit of the played demos (2026-12-07, the owner, of the site's product demos: "they look cheap
 * and poor quality", after the home page's played week, which they loved). A played demo is the app's
 * own screen at the app's own sizes, opening on a full, meaningful state, where a pointer does two to
 * four real things (a press, a drag, a typed line) and the screen answers in place; never rows popping
 * in one by one. The rules every demo keeps:
 *   - people are the drawn portraits (`Face`, public/people), products Fork's 3D pictures (`ProductTile`,
 *     public/product-art), states the app's own `StatusPill`; no initials in circles, no upper-case tags
 *   - type at the app's sizes: 13–14px for what is read, 12px at the least, 15–19px for a title
 *   - the pointer goes to measured spots: give each target `data-wb="<name>"` and read it with `at()`
 *     (in the demo root's own pixels, transforms included); a press is `<Press on />` inside the target
 *   - what a press leads to says itself on the ink bar at the foot (`Bar`), as the app's action bars do
 *   - the loop ends where it began (or a step on: a new day, the next week), so it never starts blank
 *   - reduced motion: the finished state, still, with no pointer and no bars
 */

/* ── People and things ─────────────────────────────────────────────────────────────── */

/**
 * The cast (the app's demo portraits, copied into public/people). Juniper Coffee, Main St: Jordan Lee
 * (new barista), Maya Chen (shift lead), Luis Romero, Priya Nair, Rosa Diaz, Sam Ortiz (baristas),
 * Ana Ruiz (manager), Dana Kim (owner, `kim`), Theo (a customer or vendor contact). A demo that needs
 * someone else copies a face from the app's backend/demo/assets/faces into public/people under the
 * person's first name.
 */
export type Person = 'jordan' | 'maya' | 'luis' | 'priya' | 'ana' | 'sam' | 'rosa' | 'theo' | 'kim' | (string & {})

export function Face({ who, size = 36, className, ring = false }: { who: Person; size?: number; className?: string; ring?: boolean }) {
  return (
    <Image
      src={`/people/${who}.png`}
      width={size}
      height={size}
      alt=""
      className={cn('shrink-0 rounded-full bg-warm-100', ring && 'ring-2 ring-white', className)}
    />
  )
}

/** A product picture's file in public/product-art (more are in the app's frontend/src/assets/product-art). */
export type Art = 'milk_carton' | 'coffee_beans' | 'cup_paper' | 'syrup_amber' | 'paper_bag' | (string & {})

/** A product's picture on a soft tile, as the app draws a product without a photo. */
export function ProductTile({ art, size = 38, tint = '#F2F0ED', className }: { art: Art; size?: number; tint?: string; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center rounded-[10px]', className)} style={{ width: size, height: size, background: tint }}>
      <Image src={`/product-art/${art}.png`} width={Math.round(size * 0.82)} height={Math.round(size * 0.82)} alt="" />
    </span>
  )
}

const TONES = {
  ok: 'bg-ok-50 text-ok-700',
  brand: 'bg-forest-50 text-forest-700',
  warn: 'bg-warn-50 text-warn-700',
  bad: 'bg-[#FEF2F2] text-[#B91C1C]',
  neutral: 'bg-warm-100 text-warm-600',
  ink: 'bg-warm-950 text-white',
} as const
export type Tone = keyof typeof TONES

/** Where something stands, in the app's words and tones. */
export function StatusPill({ tone = 'neutral', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex h-[22px] shrink-0 items-center whitespace-nowrap rounded-full px-2 text-[12px] font-semibold transition-colors duration-300', TONES[tone], className)}>{children}</span>
}

/* ── Playing ───────────────────────────────────────────────────────────────────────── */

export type Box = { x: number; y: number; w: number; h: number }
export type Point = { left: number; top: number }

/**
 * A played demo's clock and measures. `ref` goes on the demo's root (which is `relative`); `step` runs
 * 0..steps and loops (reduced motion: `finalStep`, still); `at('name', fx, fy)` is a point inside the
 * element marked `data-wb="name"`, in the root's own pixels.
 */
export function usePlayed(
  steps: number,
  { ms, holdMs = 1400, startDelay = 900, finalStep = steps, threshold = 0.35 }: { ms: number | number[]; holdMs?: number; startDelay?: number; finalStep?: number; threshold?: number },
) {
  const { ref, inView } = useInView<HTMLDivElement>(threshold)
  const reduced = usePrefersReducedMotion()
  const played = useSequence(steps, { inView, ms, holdMs, startDelay })
  const animate = !reduced
  const step = animate ? played : finalStep
  const { spots, at } = useSpots(ref, step)
  return { ref, step, animate, at, spots }
}

/**
 * Where each target (an element with `data-wb`) sits inside the box, in the box's own pixels: read
 * from the page on every step (the type settles after the first paint) and again on a resize. A box
 * drawn smaller with a transform is measured in its own units, so what is placed inside it lands.
 */
export function useSpots(boxRef: RefObject<HTMLElement | null>, step: number) {
  const [spots, setSpots] = useState<Record<string, Box>>({})
  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => {
      const b = box.getBoundingClientRect()
      const k = box.offsetWidth ? b.width / box.offsetWidth : 1
      const out: Record<string, Box> = {}
      box.querySelectorAll<HTMLElement>('[data-wb]').forEach((el) => {
        const r = el.getBoundingClientRect()
        out[el.dataset.wb as string] = { x: (r.left - b.left) / k, y: (r.top - b.top) / k, w: r.width / k, h: r.height / k }
      })
      setSpots(out)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    return () => ro.disconnect()
  }, [boxRef, step])

  const at = (key: string, fx = 0.5, fy = 0.5): Point | null => {
    const b = spots[key]
    return b ? { left: b.x + b.w * fx, top: b.y + b.h * fy } : null
  }
  return { spots, at }
}

/** After a press the pointer steps off the button, so the words that replace it can be read. */
export const nudge = (p: Point | null, dx: number, dy: number): Point | null => (p ? { left: p.left + dx, top: p.top + dy } : null)

/** The pointer, its tip on the spot. With nowhere to be it fades where it rests. */
export function Pointer({ at, rest = null, grabbing = false }: { at: Point | null; rest?: Point | null; grabbing?: boolean }) {
  const place = at ?? rest
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute z-30 transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', at ? 'opacity-100' : 'opacity-0')}
      style={{ left: (place?.left ?? 0) - 4, top: (place?.top ?? 0) - 4 }}
    >
      <MousePointer2 className={cn('h-6 w-6 fill-warm-950 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)] transition-[scale] duration-150', grabbing && 'scale-90')} strokeWidth={1.5} />
    </div>
  )
}

/** A press on the element it sits in (which is `relative`): one ring, once the pointer has got there. */
export function Press({ on, delay = 750 }: { on: boolean; delay?: number }) {
  return on ? <span className="pv-tap" style={{ animationDelay: `${delay}ms` }} /> : null
}

/**
 * The bar that floats at the foot of a screen: a count and its actions, or what just happened (green).
 * Place it inside a `pointer-events-none absolute bottom-… left-1/2` box; it centres itself there.
 */
export function Bar({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'absolute bottom-0 left-0 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-warm-950 py-1.5 pl-[18px] pr-1.5 text-white shadow-[0_20px_40px_-16px_rgba(27,26,25,0.6)] transition-[opacity,scale] duration-300',
        on ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}

/**
 * Where a demo is wider than the screen (a phone) and scrolls sideways, it follows the pointer, so
 * what is being done is in view. `scale` is the demo's own scale when it is drawn smaller.
 */
export function useFollow(scrollRef: RefObject<HTMLElement | null>, point: Point | null, scale = 1) {
  const left = point?.left
  useEffect(() => {
    const el = scrollRef.current
    if (!el || left == null || el.scrollWidth <= el.clientWidth + 1) return
    el.scrollTo({ left: Math.max(0, left * scale - el.clientWidth / 2), behavior: 'smooth' })
  }, [scrollRef, left, scale])
}
