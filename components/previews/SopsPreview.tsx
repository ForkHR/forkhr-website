'use client'

import { Camera, Check, ClipboardList, Thermometer } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Checkbox, IconTile, Initials, Pill, Progress } from './bits'
import { useInView, useSequence } from './useSequence'

// Operations: the shift work Maya's opening shift carries at the left (a checklist, a logbook, a
// count list and her to-dos, as Today lists them), and the opening checklist being ticked on the right.
const SHIFT_WORK = [
  { name: 'Opening', note: '5 steps', color: 'bg-forest-500' },
  { name: 'Fridge temps', note: 'Logbook', color: 'bg-ok-500' },
  { name: 'Morning count', note: '24 items', color: 'bg-warn-500' },
  { name: 'Restock the cups', note: 'To-do', color: 'bg-plum-600' },
  { name: 'Summer cleaning', note: '3 left', color: 'bg-bad-500' },
]

const STEPS = [
  { label: 'Unlock and disarm the alarm' },
  { label: 'Check walk-in temperature', meta: '36°F · in range', kind: 'temp' },
  { label: 'Photo of the line, ready for service', kind: 'photo' },
  { label: 'Count the float in the till', meta: '$200.00 · matches' },
  { label: 'Turn on the front-of-house lights' },
]

export default function SopsPreview({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useSequence(7, { inView, ms: [400, 650, 650, 650, 650, 650, 900], holdMs: 3000 })
  const done = Math.max(0, Math.min(STEPS.length, step - 1))
  const complete = step >= 7

  return (
    // minmax(0, …) tracks: truncated labels must not stretch the grid past a phone-width frame
    <div ref={ref} className={cn('grid grid-cols-1 text-warm-950 @lg:grid-cols-[170px_minmax(0,1fr)]', className)}>
      {/* What the shift carries */}
      <aside className="hidden border-r border-warm-100 bg-warm-50 @lg:block">
        <div className="px-3 pb-1.5 pt-3 text-[10px] font-bold text-warm-400">On your shift</div>
        {SHIFT_WORK.map((b, i) => (
          <div key={b.name} className={cn('flex items-center gap-2 px-3 py-2 text-[11px]', i === 0 && 'bg-white font-semibold')}>
            <span className={cn('h-1.5 w-1.5 rounded-full', b.color)} />
            <span className="min-w-0 flex-1 truncate">{b.name}</span>
            {b.note && <span className="text-[9px] text-warm-400">{b.note}</span>}
          </div>
        ))}
        <div className="px-3 pb-3 pt-2 text-[10px] text-warm-400">
          <div className="mb-1 font-bold">Opening shift</div>
          <div>6:30 AM – 2:30 PM · Main St</div>
        </div>
      </aside>

      {/* The entry */}
      <div className="relative">
        {/* Phone-width frames (under @xs) drop the icon and the assignee so the status fits */}
        <div className="flex items-center gap-3 border-b border-warm-100 px-4 py-3">
          <IconTile tone="brand" size={34} className="hidden @xs:inline-flex">
            <ClipboardList />
          </IconTile>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold">Opening checklist</div>
            <div className="flex min-w-0 items-center gap-1.5 whitespace-nowrap text-[11px] text-warm-500">
              <span className="truncate">Opening shift</span>
              <span className="hidden items-center gap-1.5 @xs:inline-flex">
                · <Initials name="Maya Chen" size={14} /> Maya
              </span>
            </div>
          </div>
          <Pill tone={complete ? 'ok' : done > 0 ? 'brand' : 'neutral'}>
            {complete ? (
              <>
                Completed<span className="hidden @xs:inline"> 7:26 AM</span>
              </>
            ) : done > 0 ? (
              'In progress'
            ) : (
              'Due'
            )}
          </Pill>
        </div>

        <div className="flex items-center gap-3 px-4 pt-3">
          <Progress value={(done / STEPS.length) * 100} tone={complete ? 'ok' : 'dark'} className="flex-1" />
          <span className="text-[11px] font-semibold tabular-nums text-warm-600">
            {done}/{STEPS.length}
          </span>
        </div>

        <ul className="mt-2">
          {STEPS.map((s, i) => {
            const checked = done > i
            return (
              <li key={s.label} data-on={step >= 1} className="pv-item flex items-center gap-3 border-t border-warm-100 px-4 py-2.5" style={{ transitionDelay: `${i * 60}ms` }}>
                <Checkbox checked={checked} />
                <div className="min-w-0 flex-1">
                  <div className={cn('pv-swap truncate text-[12px] font-medium', checked && 'text-warm-400 line-through')}>{s.label}</div>
                  {s.meta && (
                    <div data-on={checked} className="pv-item text-[10.5px] text-warm-500">
                      {s.meta}
                    </div>
                  )}
                </div>
                {s.kind === 'photo' && (
                  <span data-on={checked} className={cn('pv-pop inline-flex items-center gap-1 rounded-md bg-warm-100 px-1.5 py-0.5 text-[10px] text-warm-600')}>
                    <Camera className="h-3 w-3" /> 1 photo
                  </span>
                )}
                {s.kind === 'temp' && (
                  <span data-on={checked} className="pv-pop inline-flex items-center gap-1 rounded-md bg-ok-50 px-1.5 py-0.5 text-[10px] font-semibold text-ok-700">
                    <Thermometer className="h-3 w-3" /> 36°F
                  </span>
                )}
              </li>
            )
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-warm-100 px-4 py-2.5 text-[10.5px] text-warm-400">
          <span>Photos, temperatures and signatures stay on the entry, with who did each</span>
          <span data-on={complete} className="pv-pop inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-ok-600">
            <Check className="h-3 w-3" /> All done
          </span>
        </div>
      </div>
    </div>
  )
}
