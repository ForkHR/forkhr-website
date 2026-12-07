'use client'

import { Check, ListChecks } from 'lucide-react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

// The pointer, its measures and the bar are every played demo's (components/previews/played.tsx)
export { Bar, Pointer, nudge, useFollow, useSpots } from '@/components/previews/played'
export type { Box, Point } from '@/components/previews/played'

/*
 * The pieces of the played schedules (the home page's WeekBuilder and the products page's
 * ScheduleShowcase), so both draw the app's week the same way: the shift chip (its colour bar, hours,
 * label and checklist pill; hatched while a draft, the accent with a tick while picked), the bar that
 * floats at the foot of the week, its Publish button, the pointer, and where the pointer's targets are.
 */

export type Color = 'blue' | 'green' | 'purple' | 'amber' | 'pink'
export const COLORS: Record<Color, { fill: string; bar: string }> = {
  blue: { fill: 'bg-forest-100', bar: 'bg-forest-500' },
  green: { fill: 'bg-ok-100', bar: 'bg-ok-500' },
  purple: { fill: 'bg-plum-100', bar: 'bg-plum-500' },
  amber: { fill: 'bg-warn-100', bar: 'bg-warn-500' },
  pink: { fill: 'bg-[#FCE7F3]', bar: 'bg-[#EC4899]' },
}

export type ChipShift = { time: string; label: string; color: Color; tasks?: number; pickDelay?: number }

/** A draft is hatched, as the app draws one; a published shift is solid. */
export const DRAFT_HATCH = 'repeating-linear-gradient(135deg, rgba(255,255,255,0.55) 0 4px, transparent 4px 9px)'

export function Chip({
  shift,
  draft = false,
  picked = false,
  carried = false,
  land = false,
  dropDelay = null,
  target = false,
  targetDelay = 0,
  tasksIn = false,
  hidden = false,
}: {
  shift: ChipShift
  draft?: boolean
  picked?: boolean
  /** Picked up: what stays behind fades. */
  carried?: boolean
  /** Just dropped here. */
  land?: boolean
  /** Dropping in from a template, a beat after the day before. */
  dropDelay?: number | null
  /** Something carried is over it: ringed in the accent (once the hand gets there). */
  target?: boolean
  targetDelay?: number
  /** Its checklist was just put on it: the pill pops in. */
  tasksIn?: boolean
  hidden?: boolean
}) {
  const col = COLORS[shift.color]
  const style: CSSProperties = {}
  if (dropDelay != null) style.animationDelay = `${dropDelay}ms`
  // The box reaches each shift a moment apart, so each turns as it is reached
  if (picked && shift.pickDelay) style.transitionDelay = `${shift.pickDelay}ms`
  if (target && targetDelay) style.transitionDelay = `${targetDelay}ms`
  if (draft && !picked) style.backgroundImage = DRAFT_HATCH
  const later = picked && shift.pickDelay ? { transitionDelay: `${shift.pickDelay}ms` } : undefined
  return (
    <div
      style={style}
      className={cn(
        'relative h-[52px] rounded-[9px] border py-1.5 pl-2.5 pr-1.5 transition-[opacity,border-color,background-color,box-shadow] duration-200',
        dropDelay != null && 'wb-drop',
        land && 'wb-land',
        picked ? 'border-forest-600 bg-forest-50' : cn(col.fill, draft ? 'border-dashed border-warm-400/70' : 'border-transparent'),
        target && 'shadow-[0_0_0_2px_var(--color-forest-500)]',
        carried && 'opacity-30',
        hidden && 'opacity-0',
      )}
    >
      <span className={cn('absolute bottom-1.5 left-[3px] top-1.5 w-[3px] rounded-full', col.bar)} />
      <span className={cn('block whitespace-nowrap text-[12px] font-semibold transition-colors duration-200', picked ? 'text-forest-700' : 'text-warm-950')} style={later}>
        {shift.time}
      </span>
      <span className="mt-0.5 flex items-center gap-1 overflow-hidden whitespace-nowrap text-[11px] text-warm-600">
        {shift.label}
        {shift.tasks && (
          <span
            title={`Checklist · ${shift.tasks} tasks`}
            className={cn('inline-flex h-4 items-center gap-0.5 rounded-full bg-white/80 px-1 text-[10.5px] font-semibold text-warm-600', tasksIn && 'wb-pill-in')}
          >
            <ListChecks className="h-2.5 w-2.5" strokeWidth={2.4} />
            {shift.tasks}
          </span>
        )}
      </span>
      <span
        style={later}
        className={cn(
          'absolute -right-1.5 -top-1.5 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-forest-600 transition-[opacity,scale] duration-200',
          picked ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
        )}
      >
        <Check className="h-[11px] w-[11px] text-white" strokeWidth={3} />
      </span>
    </div>
  )
}

export function PublishButton({ spot, tap }: { spot: string; tap: boolean }) {
  return (
    <span data-wb={spot} className="relative inline-flex h-[34px] items-center rounded-full bg-white px-3.5 text-[13.5px] font-semibold text-warm-950">
      Publish
      {/* The press, once the pointer has got there */}
      {tap && <span className="pv-tap" style={{ animationDelay: '750ms' }} />}
    </span>
  )
}
