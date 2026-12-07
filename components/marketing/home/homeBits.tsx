import { Coffee, ShieldCheck, Star } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/*
 * Small pieces the home page's sections share (2026-12-07, the owner's pick of "A, take two" on
 * https://claude.ai/artifact/XQqaJTdSdXuBKbepuVfMud#artboard-HireA2 and the page under it). The people
 * are the demo's drawn portraits (the app's backend/demo/assets/faces), the products Fork's own 3D
 * pictures (the app's frontend/scripts/product-art), both copied into public/.
 *
 * The cast, the same as the other demos: Juniper Coffee, Main St. Jordan Lee (the new barista),
 * Maya Chen (shift lead), Luis Romero, Priya Nair, Rosa Diaz, Sam Ortiz (baristas), Ana Ruiz (manager),
 * Dana Kim (owner); Bluebird Dairy (not on Fork, replies by email), Northside Roasters (on Fork).
 */

// The people, products and status pills are the played demos' own (components/previews/played.tsx)
export { Face, ProductTile, StatusPill } from '@/components/previews/played'
export type { Art, Person, Tone } from '@/components/previews/played'

/** The three badges Jordan holds: two course badges and a recognition. */
const BADGES = {
  latte: { Icon: Coffee, bg: 'bg-warn-100', fg: 'text-warn-700', label: 'Latte art (course badge)' },
  safe: { Icon: ShieldCheck, bg: 'bg-ok-100', fg: 'text-ok-700', label: 'Food safe (course badge)' },
  team: { Icon: Star, bg: 'bg-forest-100', fg: 'text-forest-700', label: 'Team player (recognition)' },
} as const

export function BadgeDisc({ kind, size = 30 }: { kind: keyof typeof BADGES; size?: number }) {
  const b = BADGES[kind]
  return (
    <span title={b.label} className={cn('inline-flex shrink-0 items-center justify-center rounded-full', b.bg)} style={{ width: size, height: size }}>
      <b.Icon className={cn(b.fg)} style={{ width: size * 0.52, height: size * 0.52 }} strokeWidth={2} aria-label={b.label} />
    </span>
  )
}

/** A label / value line inside a small card. */
export function Row({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4 border-t border-warm-100 py-2 text-[14px]', className)}>
      <span className="text-warm-500">{label}</span>
      <span className="text-right font-medium text-warm-950">{children}</span>
    </div>
  )
}
