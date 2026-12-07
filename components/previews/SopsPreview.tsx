'use client'

import { Camera, Check, ClipboardList, ListChecks, ListTodo, Thermometer } from 'lucide-react'
import { useLayoutEffect, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '@/lib/utils'
import { Bar, Face, ProductTile, Press, StatusPill, usePlayed } from './played'

/*
 * Checklists on the shift, played (2026-12-07, the owner: the demos "look cheap and poor quality").
 * Maya's opening shift on her phone's Today, as the app has it since checklists went with the shifts
 * that do them: the shift, then the Opening checklist it carries, its tasks ticked right there on a
 * timeline (when each was answered at the left, a circle each on one rail). It opens two tasks in:
 *   1  Maya ticks Dial in the espresso
 *   2  the photo task: a tap on the camera and the pastry case's photo sits on the task
 *   3  the float: $200.00 typed in the box, inside the range, so the task is done
 *   4  the last tick: the checklist is done at 7:12 AM, and the bar says so
 * Where there is room (a window, not a phone), the manager's Today at Main St stands beside the phone
 * and its Opening checklist row fills as Maya ticks, beside the shop's logbook, count list and a
 * to-do on the shift. Words are the app's: "4 of 6 done", "Done 7:12 AM", "Out of range" never shown
 * here because every answer is inside its range. Reduced motion: the finished checklist, still.
 */

type Task = { key: string; name: string; kind: 'tick' | 'number' | 'photo'; at: string; value?: string; range?: string; doneAt: number }
// `doneAt`: the step it is done by (0 = already done when the demo opens)
const TASKS: Task[] = [
  { key: 'alarm', name: 'Alarm off, door open', kind: 'tick', at: '6:31', doneAt: 0 },
  { key: 'temp', name: 'Walk-in temperature', kind: 'number', value: '36 °F', range: '33–41 °F', at: '6:34', doneAt: 0 },
  { key: 'espresso', name: 'Dial in the espresso', kind: 'tick', at: '6:52', doneAt: 1 },
  { key: 'pastry', name: 'Pastry case photo', kind: 'photo', at: '7:04', doneAt: 2 },
  { key: 'float', name: 'Count the float', kind: 'number', value: '$200.00', range: '$195–205', at: '7:09', doneAt: 3 },
  { key: 'lights', name: 'Lights and music on', kind: 'tick', at: '7:12', doneAt: 4 },
]

const STEPS = 4
const DELAYS = [1300, 1400, 1500, 2200]

/** The demo's own width, to lay it out as a phone (narrow) or a window with the manager's side (wide). */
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

export default function SopsPreview({ className }: { className?: string }) {
  const { ref, step, animate } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })
  const width = useWidth(ref)
  const wide = width >= 500
  const done = TASKS.filter((t) => t.doneAt <= step).length
  const finished = done === TASKS.length

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {wide ? (
        <div className="grid grid-cols-[minmax(0,1fr)_244px] gap-4 bg-[#FCFBFA] p-4">
          <ManagerToday done={done} finished={finished} />
          {/* Maya's phone */}
          <div className="rounded-[36px] bg-warm-950 p-[6px] shadow-[0_28px_50px_-26px_rgba(27,26,25,0.7)]">
            <div className="overflow-hidden rounded-[30px] bg-white">
              <PhoneToday step={step} animate={animate} done={done} finished={finished} compact />
            </div>
          </div>
        </div>
      ) : (
        // A phone's own screen (the Phone frame, about 270 wide) is drawn tighter, to fit its height
        <PhoneToday step={step} animate={animate} done={done} finished={finished} tight={width > 0 && width < 330} />
      )}

      {animate && (
        <div className={cn('pointer-events-none absolute', wide ? 'bottom-7 left-[calc(50%-130px)]' : 'bottom-4 left-1/2')}>
          <Bar on={finished} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[13.5px] font-semibold">{wide ? 'Opening checklist done' : width < 330 ? 'Done at 7:12 AM' : 'Opening checklist done at 7:12 AM'}</span>
          </Bar>
        </div>
      )}
    </div>
  )
}

/** The manager's Today at Main St: what the shifts carry, each with where it stands. */
function ManagerToday({ done, finished }: { done: number; finished: boolean }) {
  return (
    <div className="min-w-0 self-start rounded-2xl bg-white shadow-[0_0_0_1px_rgba(27,26,25,0.07)]">
      <div className="flex items-baseline justify-between gap-2 border-b border-warm-100 px-3.5 py-3">
        <span className="text-[15px] font-semibold">Today at Main St</span>
        <span className="text-[12px] text-warm-500">Fri, Dec 11</span>
      </div>
      <WorkRow
        icon={<ListChecks className="h-4 w-4" />}
        tint="bg-forest-100 text-forest-700"
        name="Opening checklist"
        line={finished ? 'Maya Chen · done 7:12 AM' : 'Maya Chen · in progress'}
        end={
          finished ? (
            <StatusPill tone="ok">Done</StatusPill>
          ) : (
            <span className="shrink-0 text-[13px] font-semibold tabular-nums text-warm-700">
              {done} of 6
            </span>
          )
        }
        bar={done / TASKS.length}
      />
      <WorkRow icon={<Thermometer className="h-4 w-4" />} tint="bg-ok-100 text-ok-700" name="Fridge temps" line="Logbook · 36 °F at 6:34 AM" who="luis" />
      <WorkRow icon={<ClipboardList className="h-4 w-4" />} tint="bg-warn-100 text-warn-700" name="Milk & pastry count" line="Count list · by 2:30 PM" />
      <WorkRow icon={<ListTodo className="h-4 w-4" />} tint="bg-plum-100 text-plum-600" name="Restock the cups" line="To-do · on Jordan's shift" who="jordan" last />
    </div>
  )
}

function WorkRow({ icon, tint, name, line, who, end, bar, last }: { icon: ReactNode; tint: string; name: string; line: string; who?: string; end?: ReactNode; bar?: number; last?: boolean }) {
  return (
    <div className={cn('px-3.5 py-3', !last && 'border-b border-warm-100')}>
      <div className="flex items-center gap-3">
        <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]', tint)}>{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold">{name}</span>
          <span className="block truncate text-[12.5px] text-warm-500">{line}</span>
        </span>
        {end ?? (who && <Face who={who} size={26} />)}
      </div>
      {bar != null && (
        <div className="ml-12 mt-2.5 h-1.5 overflow-hidden rounded-full bg-warm-100">
          <div className={cn('h-full rounded-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', bar >= 1 ? 'bg-ok-500' : 'bg-warm-950')} style={{ width: `${bar * 100}%` }} />
        </div>
      )}
    </div>
  )
}

/** Maya's Today on Maya's phone: the shift, then its Opening checklist, ticked in place. */
function PhoneToday({ step, animate, done, finished, compact = false, tight = false }: { step: number; animate: boolean; done: number; finished: boolean; compact?: boolean; tight?: boolean }) {
  const small = compact || tight
  return (
    <div className={cn(small ? 'px-3.5 pb-3 pt-3' : 'px-4 pb-5 pt-4')}>
      <div className="flex items-baseline justify-between">
        <span className="text-[19px] font-semibold">Today</span>
        <span className="text-[12px] text-warm-500">Fri, Dec 11</span>
      </div>

      {/* The shift */}
      <div className={cn('flex items-center gap-2.5 rounded-2xl bg-warm-100/70 px-3', small ? 'mt-2.5 py-2' : 'mt-3 py-2.5')}>
        <Face who="maya" size={32} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13.5px] font-semibold">Opening · Main St</span>
          <span className="block truncate text-[12px] text-warm-500">6:30 AM – 2:30 PM</span>
        </span>
        <StatusPill tone="brand" className={small ? 'hidden' : undefined}>
          <span className="pv-live mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-forest-500 text-forest-500" />
          On the clock
        </StatusPill>
      </div>

      {/* The checklist the shift carries */}
      <div className={cn('flex items-center gap-2.5', small ? 'mt-3' : 'mt-3.5')}>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-forest-100 text-forest-700">
          <ListChecks className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold">Opening checklist</span>
          <span className={cn('block truncate text-[12px] transition-colors duration-300', finished ? 'font-medium text-ok-700' : 'text-warm-500')}>
            {finished ? 'Done 7:12 AM' : `${done} of ${TASKS.length} done`}
          </span>
        </span>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-warm-100">
        <div
          className={cn('h-full rounded-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]', finished ? 'bg-ok-500' : 'bg-warm-950')}
          style={{ width: `${(done / TASKS.length) * 100}%` }}
        />
      </div>

      {/* The tasks, a timeline: when each was answered, a circle each on one rail */}
      <ol key={step === 0 ? 'fresh' : 'run'} className={cn('mt-2', animate && step === 0 && 'pv-fade-in')}>
        {TASKS.map((t, i) => {
          const isDone = t.doneAt <= step
          const prevDone = i > 0 && TASKS[i - 1].doneAt <= step
          const pressing = animate && t.doneAt === step && step > 0
          return (
            <li key={t.key} className={cn('grid items-start gap-x-2', small ? 'grid-cols-[30px_22px_minmax(0,1fr)]' : 'grid-cols-[34px_22px_minmax(0,1fr)]')}>
              <span className={cn('text-right text-[12px] tabular-nums transition-opacity duration-300', small ? 'pt-[11px]' : 'pt-[13px]', isDone ? 'text-warm-500 opacity-100' : 'opacity-0')}>{t.at}</span>
              {/* The rail and the circle */}
              <span className="relative flex justify-center self-stretch">
                {i > 0 && <span className={cn('absolute top-0 w-[2px] transition-colors duration-300', small ? 'h-[11px]' : 'h-[13px]', prevDone && isDone ? 'bg-warm-950' : 'bg-warm-200')} />}
                {i < TASKS.length - 1 && <span className={cn('absolute bottom-0 w-[2px] transition-colors duration-300', small ? 'top-[31px]' : 'top-[33px]', isDone && TASKS[i + 1].doneAt <= step ? 'bg-warm-950' : 'bg-warm-200')} />}
                <span
                  className={cn(
                    'relative inline-flex h-[22px] w-[22px]', small ? 'mt-[9px]' : 'mt-[11px]', 'items-center justify-center rounded-full border-2 transition-colors duration-300',
                    isDone ? 'border-warm-950 bg-warm-950' : 'border-warm-300 bg-white',
                  )}
                >
                  <Check className={cn('h-3 w-3 text-white transition-[opacity,scale] duration-300', isDone ? 'scale-100 opacity-100' : 'scale-50 opacity-0')} strokeWidth={3} />
                  {t.kind === 'tick' && <Press on={pressing} delay={120} />}
                </span>
              </span>
              <span className={cn('min-w-0', small ? 'py-2' : 'py-2.5')}>
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13.5px] font-medium">{t.name}</span>
                  {t.kind === 'photo' && (
                    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center">
                      <span className={cn('absolute inset-0 inline-flex items-center justify-center rounded-lg bg-warm-100 text-warm-600 transition-opacity duration-300', isDone ? 'opacity-0' : 'opacity-100')}>
                        <Camera className="h-3.5 w-3.5" />
                        <Press on={pressing} delay={120} />
                      </span>
                      <span className={cn('absolute inset-0 transition-[opacity,scale] duration-500', isDone ? 'scale-100 opacity-100 delay-300' : 'scale-75 opacity-0')}>
                        <ProductTile art="croissant" size={28} tint="#F6E7CF" className="rounded-lg" />
                      </span>
                    </span>
                  )}
                </span>
                {t.kind === 'number' && (
                  <span className={cn('flex items-center gap-2', small ? 'mt-1' : 'mt-1.5')}>
                    <span
                      className={cn(
                        'inline-flex h-7 items-center rounded-lg border px-2', small ? 'min-w-[64px]' : 'min-w-[74px]', 'text-[13px] font-semibold tabular-nums transition-colors duration-300',
                        isDone ? 'border-ok-500/60 bg-ok-50 text-ok-700' : 'border-warm-200 bg-white',
                      )}
                    >
                      {/* Typed, a character at a time */}
                      <span
                        className={cn('inline-block overflow-hidden whitespace-nowrap', animate && t.doneAt === step && step > 0 ? 'transition-[max-width] duration-700 ease-[steps(7,end)]' : '')}
                        style={{ maxWidth: isDone ? 72 : 0 }}
                      >
                        {t.value}
                      </span>
                    </span>
                    <span className="truncate text-[12px] text-warm-500">{t.range}</span>
                  </span>
                )}
                {t.kind === 'photo' && isDone && !small && <span className="mt-0.5 block text-[12px] text-warm-500">1 photo</span>}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
