'use client'

import { Check, CircleAlert, FileText, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Typing } from './bits'
import { Bar, Face, Pointer, Press, StatusPill, nudge, usePlayed, type Person, type Point, type Tone } from './played'

/*
 * One applicant for Barista at Main St, from the job board to hired, played (2026-12-07, the owner:
 * the demos "look cheap and poor quality"). As in the app (hiringControllers.js and frontend
 * CLAUDE.md on hiring): the AI summary is written from the resume and the screening answers (a
 * summary, highlights, what to ask about, a fit); the candidate accepts the interview from the email;
 * Hire is the stage bar's, and the hire makes the profile and the app invite.
 *   1–3  Summarize with AI: the summary, its highlights and one thing to ask about
 *   4–5  Schedule interview: Jordan accepts Thu 3:00 PM from the email
 *   6–7  Hire: Jordan's profile and app invite are ready
 */

/** Who else applied to the listing (shown as faces beside it). */
const APPLICANTS: { who: Person }[] = [{ who: 'jordan' }, { who: 'amira' }, { who: 'malik' }]

const ANSWERS = ['Weekends: yes', 'Food handler card: yes', 'Opens at 6 AM: yes']
const HIGHLIGHTS = ['Three years at a busy café', 'Food handler card', 'Free weekends and early opens']
const STAGES = ['Applied', 'Interview', 'Hired']

const STEPS = 7
const DELAYS = [1300, 1000, 1400, 1200, 900, 1600, 900]

export default function ApplicantPreview({ className }: { className?: string }) {
  const { ref, step, animate, at: atAny, spots } = usePlayed(STEPS, { ms: DELAYS, holdMs: 2600 })
  const at = (key: string, fx?: number, fy?: number) => (spots[key]?.w ? atAny(key, fx, fy) : null)

  const summarizing = step === 2
  const summed = step >= 3
  const stage = step >= 7 ? 2 : step >= 5 ? 1 : 0
  const jordanStage: { tone: Tone; words: string } = stage === 2 ? { tone: 'ok', words: 'Hired' } : stage === 1 ? { tone: 'warn', words: 'Interview' } : { tone: 'neutral', words: 'Applied' }

  const CURSOR: Record<number, Point | null> = {
    0: null,
    1: at('summarize'),
    2: at('summarize'),
    3: nudge(at('summarize'), 40, 70),
    4: at('interview'),
    5: nudge(at('interview'), -30, 40),
    6: at('hire'),
    7: nudge(at('hire'), -40, 40),
  }
  const cursor = animate ? (CURSOR[step] ?? null) : null

  return (
    <div ref={ref} className={cn('relative text-warm-950', className)}>
      {/* Back to the start, softly */}
      <div key={step === 0 ? 'fresh' : 'on'} className={cn(animate && step === 0 && 'pv-fade-in')}>
        {/* The listing, with who applied to it */}
        <div className="flex items-center gap-3 border-b border-warm-100 bg-[#FCFBFA] px-5 py-2.5">
          <span className="text-[14px] font-semibold">Barista · Main St</span>
          <span className="flex -space-x-2">
            {APPLICANTS.map((a) => (
              <Face key={a.who} who={a.who} size={22} ring />
            ))}
          </span>
          <span className="text-[12.5px] text-warm-500">3 applicants</span>
          <span className="ml-auto hidden truncate text-[12.5px] text-warm-400 @md:block">jobs.forkhr.com/juniper</span>
        </div>

        <div className="min-w-0">
          {/* The applicant */}
          <div className="flex items-center gap-3 border-b border-warm-100 px-5 py-3.5">
            <Face who="jordan" size={40} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-semibold">Jordan Lee</span>
              <span className="block truncate text-[12.5px] text-warm-500">Applied Mon 9:14 AM · from your job board</span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 @md:flex">
              {STAGES.map((s, i) => (
                <span key={s} className="flex items-center gap-1">
                  {i > 0 && <span className={cn('h-px w-3 transition-colors duration-300', stage >= i ? 'bg-warm-950' : 'bg-warm-200')} />}
                  <span
                    className={cn(
                      'inline-flex h-6 items-center rounded-full px-2 text-[12px] font-semibold transition-colors duration-300',
                      stage >= i ? (i === 2 ? 'bg-ok-600 text-white' : 'bg-warm-950 text-white') : 'bg-warm-100 text-warm-400',
                    )}
                  >
                    {s}
                  </span>
                </span>
              ))}
            </span>
            <StatusPill tone={jordanStage.tone} className="@md:hidden">
              {jordanStage.words}
            </StatusPill>
          </div>

          {/* What they sent */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-warm-100 px-5 py-3 text-[12.5px]">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-warm-100 px-2.5 font-medium text-warm-700">
              <FileText className="h-3.5 w-3.5" /> Resume.pdf
            </span>
            {ANSWERS.map((a) => (
              <span key={a} className="inline-flex h-7 items-center rounded-full px-2.5 text-warm-600 ring-1 ring-warm-200">
                {a}
              </span>
            ))}
          </div>

          {/* The AI summary: always the same room, so the screen never changes height */}
          <div className="px-5 py-3">
            <div className="relative h-[176px] overflow-hidden rounded-2xl bg-forest-50/60 p-3.5 ring-1 ring-forest-100">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest-700">
                  <Sparkles className="h-4 w-4" />
                  {summed ? 'AI summary' : summarizing ? 'Summarizing' : 'AI summary'}
                  {summarizing && <Typing className="text-forest-500" />}
                </span>
                {summed && (
                  <StatusPill tone="ok" className="pv-fade-in">
                    Good fit
                  </StatusPill>
                )}
              </div>

              {summed ? (
                <div className="pv-fade-in">
                  <p className="mt-2 text-[13px] leading-snug text-warm-700">Three years as a barista at a busy café, opening alone and training new staff. Free on weekends.</p>
                  <ul className="mt-2 space-y-1">
                    {HIGHLIGHTS.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-[12.5px] text-warm-700">
                        <Check className="h-3.5 w-3.5 shrink-0 text-ok-600" strokeWidth={3} />
                        {h}
                      </li>
                    ))}
                    <li className="flex items-center gap-2 text-[12.5px] text-warm-700">
                      <CircleAlert className="h-3.5 w-3.5 shrink-0 text-warn-600" />
                      Ask about closing: none yet
                    </li>
                  </ul>
                </div>
              ) : (
                <div className={cn('flex h-[124px] flex-col justify-center transition-opacity duration-300', summarizing && 'opacity-40')}>
                  <p className="text-[13px] leading-snug text-warm-600">Reads the resume and the answers, and says how they fit the job.</p>
                  <span data-wb="summarize" className="relative mt-3 inline-flex h-8 w-fit items-center gap-1.5 rounded-full bg-forest-600 px-3.5 text-[13px] font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Summarize with AI
                    <Press on={animate && step === 1} />
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* The interview, then the hire */}
          <div className="flex items-center gap-2 border-t border-warm-100 px-5 py-3">
            <span className="min-w-0 flex-1 truncate text-[12.5px] text-warm-500">
              {stage === 2 ? (
                <span className="pv-fade-in">Hired as Barista · Main St</span>
              ) : stage === 1 ? (
                <span className="pv-fade-in">
                  <b className="font-semibold text-warm-950">Thu, Dec 10 · 3:00 PM</b> · accepted
                </span>
              ) : (
                'No interview yet'
              )}
            </span>
            <span
              data-wb="interview"
              className={cn(
                'relative inline-flex h-9 shrink-0 items-center rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-300',
                stage >= 1 ? 'border-warm-100 text-warm-400' : 'border-warm-200 text-warm-800',
              )}
            >
              {stage >= 1 ? 'Interview booked' : 'Schedule interview'}
              <Press on={animate && step === 4} />
            </span>
            <span
              data-wb="hire"
              className={cn(
                'relative inline-flex h-9 shrink-0 items-center rounded-full px-4 text-[13px] font-semibold transition-colors duration-300',
                stage === 2 ? 'bg-ok-50 text-ok-700' : 'bg-warm-950 text-white',
              )}
            >
              {stage === 2 ? 'Hired' : 'Hire'}
              <Press on={animate && step === 6} />
            </span>
          </div>
        </div>
      </div>

      {animate && (
        <div className="pointer-events-none absolute bottom-3.5 left-1/2">
          <Bar on={step === 5} className="pr-[18px]">
            <Face who="jordan" size={22} className="mr-2" />
            <span className="text-[14px] font-semibold">Jordan accepted Thu 3:00 PM from the email</span>
          </Bar>
          <Bar on={step === 7} className="bg-ok-700 pr-[18px]">
            <Check className="mr-2 h-4 w-4" strokeWidth={2.6} />
            <span className="text-[14px] font-semibold">Hired · profile and app invite are ready</span>
          </Bar>
        </div>
      )}

      <Pointer at={cursor} />
    </div>
  )
}
