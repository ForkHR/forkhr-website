'use client'

import { Check, FileSignature, FileText, Sparkles, BadgeCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { BadgeDisc, Face, StatusPill, type Person, type Tone } from './homeBits'

/*
 * "Everything about the people who work for you": the five parts of a person's time at the shop, a
 * tab each, each with what Fork does, an "Instead of" line and a still of the app's own screen. The
 * plan named on each is the lowest that has it (lib/catalog.ts, the app's config/entitlements.js).
 */

type Part = { key: string; label: string; plan: string; lede: string; points: string[]; instead: string; still: ReactNode }

const PARTS: Part[] = [
  {
    key: 'hire',
    label: 'Hire',
    plan: 'Essential',
    lede: 'Post the job to your own job board and read every applicant on one page, with an AI read of the résumé, the interview questions and a scorecard.',
    points: ['Your job board, with a QR sign for the window', 'Interviews booked from the applicant’s page', 'Hire puts them on the job and starts onboarding'],
    instead: 'applicants in five inboxes.',
    still: <HireStill />,
  },
  {
    key: 'paper',
    label: 'Paperwork',
    plan: 'Pro · Premium',
    lede: 'Every kind: I-9 and W-4, your state’s forms, contracts signed on the phone, documents with expiry dates and certificates like the food handler card.',
    points: ['Each job asks for what it needs, through its onboarding guide', 'Expiring certificates show up before they lapse', 'Tax and bank details encrypted, shown only to who may see them'],
    instead: 'a binder of I-9s and a missing food handler card.',
    still: <PaperStill />,
  },
  {
    key: 'train',
    label: 'Training',
    plan: 'Pro · Premium',
    lede: 'Courses with quick checks and badges, a handbook people acknowledge, recipes, a library and FAQs. Everyone sees their own path.',
    points: ['Courses in order, the next one unlocking', 'Badges show on profiles and the schedule', 'A new policy version is asked again, with dates'],
    instead: 'training PDFs nobody opens.',
    still: <TrainStill />,
  },
  {
    key: 'grow',
    label: 'Reviews & raises',
    plan: 'Pro',
    lede: 'Self reviews beside the manager’s, 1:1 check-ins, goals and notes through the year, and the raise approved in the same place.',
    points: ['Their shifts, lates and shout-outs beside the questions', 'Compared with coworkers in the same job', 'Review rounds for the whole team at once'],
    instead: '1:1 notes you can’t find at review time.',
    still: <GrowStill />,
  },
  {
    key: 'records',
    label: 'Write-ups & records',
    plan: 'Premium',
    lede: 'Write-ups on a discipline ladder, signed by the person, with the shift attached. Termination records that fill in the state’s own paper.',
    points: ['Verbal, written, final: where each person stands', 'The employee signs on their phone', 'Nothing is deleted: changes are kept as history'],
    instead: 'write-ups on paper in a desk drawer.',
    still: <RecordsStill />,
  },
]

export default function PeopleSteps() {
  const [tab, setTab] = useState(PARTS[0].key)
  const cur = PARTS.find((p) => p.key === tab) ?? PARTS[0]

  return (
    <div>
      <div role="tablist" aria-label="Parts" className="flex flex-wrap gap-2">
        {PARTS.map((p, i) => {
          const on = p.key === cur.key
          return (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(p.key)}
              className={cn(
                'inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border pl-1.5 pr-4 text-[15px] font-medium transition-colors',
                on ? 'border-warm-950 bg-warm-950 text-white' : 'border-warm-200 bg-white text-warm-700 hover:border-warm-300',
              )}
            >
              <span className={cn('inline-flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold', on ? 'bg-white text-warm-950' : 'bg-warm-100 text-warm-600')}>{i + 1}</span>
              {p.label}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="mt-6 grid grid-cols-1 items-center gap-10 rounded-[28px] bg-warm-50 p-6 md:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[28px] font-semibold tracking-tight text-warm-950">{cur.label}</h3>
            <span className="inline-flex h-[22px] items-center rounded-full border border-warm-200 bg-white px-2 text-[12px] font-semibold text-warm-600">{cur.plan}</span>
          </div>
          <p className="mt-3 text-[17px] leading-relaxed text-warm-600">{cur.lede}</p>
          <ul className="mt-5 space-y-2.5">
            {cur.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-[15.5px] leading-snug text-warm-950">
                <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ok-600" strokeWidth={2.4} />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-warm-200 pt-4 text-[14.5px] text-warm-500">
            <span className="text-warm-400">Instead of </span>
            {cur.instead}
          </p>
        </div>
        <div className="min-h-[470px] rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-40px_rgba(27,26,25,0.5),0_0_0_1px_rgba(27,26,25,0.06)]">{cur.still}</div>
      </div>
    </div>
  )
}

function Head({ who, title, sub, pill }: { who: Person; title: string; sub: string; pill?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-1 pb-3.5">
      <Face who={who} size={40} />
      <div className="min-w-0 flex-1">
        <div className="text-[17px] font-semibold text-warm-950">{title}</div>
        <div className="text-[13.5px] text-warm-500">{sub}</div>
      </div>
      {pill}
    </div>
  )
}

function ListRow({ lead, title, sub, pill, tone = 'neutral' }: { lead: ReactNode; title: string; sub: string; pill: string; tone?: Tone }) {
  return (
    <div className="flex items-center gap-3 border-t border-warm-100 px-1 py-3">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-semibold text-warm-950">{title}</div>
        <div className="truncate text-[13.5px] text-warm-500">{sub}</div>
      </div>
      <StatusPill tone={tone}>{pill}</StatusPill>
    </div>
  )
}

function HireStill() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1 pb-3.5">
        <span className="text-[18px] font-semibold text-warm-950">Barista · Main St</span>
        <span className="text-[13.5px] text-warm-500">On your job board · 18 applied</span>
      </div>
      <div className="flex flex-wrap gap-1.5 px-1 pb-3.5 text-[13px]">
        <span className="inline-flex h-[30px] items-center rounded-full bg-warm-950 px-3 text-white">New 6</span>
        <span className="inline-flex h-[30px] items-center rounded-full bg-warm-100 px-3">Interview 3</span>
        <span className="inline-flex h-[30px] items-center rounded-full bg-warm-100 px-3">Offer 1</span>
        <span className="inline-flex h-[30px] items-center rounded-full bg-warm-100 px-3">Hired 2</span>
      </div>
      <ListRow lead={<Face who="jordan" size={40} />} title="Jordan Lee" sub="2 years at a café · weekends free · 10 min away" pill="Interview Thu 2:00 PM" tone="brand" />
      <ListRow lead={<Face who="theo" size={40} />} title="Theo Grant" sub="Latte art, 3 years · evenings only" pill="Would hire · 4 of 5" tone="ok" />
      <ListRow lead={<Face who="kim" size={40} />} title="Kim Park" sub="First job · applied today" pill="New" />
      <div className="mt-1.5 flex items-start gap-2.5 rounded-[14px] bg-warm-50 px-3.5 py-3">
        <Sparkles className="mt-0.5 h-[18px] w-[18px] shrink-0 text-forest-700" />
        <span className="text-[14px] leading-snug text-warm-700">The AI read of Jordan’s résumé, the interview questions for a barista and the scorecard sit on one page. Hire puts Jordan on the job and starts onboarding.</span>
      </div>
    </div>
  )
}

const PAPER: { name: string; kind: string; state: string; tone: Tone; Icon: typeof FileText }[] = [
  { name: 'I-9', kind: 'Employment form · Section 2', state: 'Review', tone: 'warn', Icon: FileText },
  { name: 'W-4', kind: 'Employment form', state: 'On file', tone: 'ok', Icon: FileText },
  { name: 'IT-2104', kind: 'New York tax form', state: 'On file', tone: 'ok', Icon: FileText },
  { name: 'Offer letter', kind: 'Contract · signed on the phone', state: 'Signed Mar 9', tone: 'ok', Icon: FileSignature },
  { name: 'Food handler card', kind: 'Certificate', state: 'Until Mar 2029', tone: 'ok', Icon: BadgeCheck },
  { name: 'Allergen awareness', kind: 'Certificate', state: 'Lapses in 21 days', tone: 'warn', Icon: BadgeCheck },
]

function PaperStill() {
  return (
    <div>
      <Head who="jordan" title="Jordan Lee · Forms & Documents" sub="5 of 6 on file · 1 waiting on you" />
      {PAPER.map((d) => (
        <ListRow
          key={d.name}
          lead={
            <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-warm-100">
              <d.Icon className="h-[17px] w-[17px] text-warm-600" strokeWidth={1.8} />
            </span>
          }
          title={d.name}
          sub={d.kind}
          pill={d.state}
          tone={d.tone}
        />
      ))}
    </div>
  )
}

function TrainStill() {
  return (
    <div>
      <div className="flex items-center gap-4 rounded-[18px] bg-warm-50 p-4">
        <span className="relative inline-flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-warm-950">
          <span className="inline-flex h-[60px] w-[60px] items-center justify-center rounded-full bg-warm-50">
            <Check className="h-[26px] w-[26px] text-ok-600" strokeWidth={2.6} aria-label="Done" />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-semibold text-warm-950">Barista basics</div>
          <div className="mt-0.5 text-[13.5px] text-warm-500">10 of 10 pages · 5 of 5 quick checks right · done Mar 14</div>
        </div>
        <div className="text-center">
          <BadgeDisc kind="latte" size={46} />
          <div className="mt-1 text-[12px] font-semibold text-warm-700">Latte art</div>
        </div>
      </div>
      <div className="px-1 pt-4 text-[13px] font-semibold text-warm-400">Next on Jordan’s path</div>
      <div className="flex items-center gap-3 border-b border-warm-100 px-1 py-3">
        <span className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-warm-950 text-[10px] font-bold">40%</span>
        <div>
          <div className="text-[15px] font-semibold text-warm-950">Food safety for cafés</div>
          <div className="text-[13px] text-warm-500">Required · due Mar 28 · 4 of 10 pages</div>
        </div>
      </div>
      <div className="flex items-center gap-3 border-b border-warm-100 px-1 py-3">
        <span className="h-[26px] w-[26px] rounded-full border-2 border-warm-300" />
        <div>
          <div className="text-[15px] font-semibold text-warm-950">Closing shift</div>
          <div className="text-[13px] text-warm-500">Unlocks after Food safety</div>
        </div>
      </div>
      <div className="px-1 pt-4 text-[13px] font-semibold text-warm-400">Handbook</div>
      <div className="flex items-center justify-between gap-3 border-b border-warm-100 px-1 py-3 text-[15px] text-warm-950">
        <span>Cash handling · v3</span>
        <StatusPill tone="ok">Acknowledged Mar 14</StatusPill>
      </div>
      <div className="flex items-center justify-between gap-3 px-1 py-3 text-[15px] text-warm-950">
        <span>Allergens at the counter</span>
        <StatusPill tone="warn">To acknowledge</StatusPill>
      </div>
    </div>
  )
}

const SCALE = ['Needs work', 'Getting there', 'Meets', 'Strong', 'Outstanding']
const RATINGS = [
  { q: 'Speed at the bar in a rush', mgr: 4, self: 3 },
  { q: 'Drinks made to the recipe', mgr: 5, self: 4 },
  { q: 'Helps the team without being asked', mgr: 5, self: 5 },
]

function GrowStill() {
  return (
    <div>
      <Head who="jordan" title="90-day review · Jordan Lee" sub="Ana’s review beside Jordan’s own · Mar 10 – Jun 8" pill={<StatusPill tone="brand">Ready to share</StatusPill>} />
      {RATINGS.map((r) => (
        <div key={r.q} className="border-t border-warm-100 px-1 py-3">
          <div className="text-[15px] font-semibold text-warm-950">{r.q}</div>
          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {SCALE.map((w, i) => {
              const n = i + 1
              const mine = n === r.mgr
              return (
                <div key={w} className={cn('flex h-9 items-center justify-center gap-1 rounded-[10px] px-1 text-center text-[11.5px] leading-tight', mine ? 'bg-warm-950 font-semibold text-white' : 'bg-warm-100 text-warm-500')}>
                  {n === r.self && <Face who="jordan" size={20} ring />}
                  <span className="hidden sm:inline">{w}</span>
                  <span className="sm:hidden">{n}</span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-warm-50 p-3.5">
        <div>
          <div className="text-[15px] font-semibold text-warm-950">Raise · $18.00 → $19.50 an hour</div>
          <div className="text-[13px] text-warm-500">Goals for the next 90 days: Latte art 2, weekend closes</div>
        </div>
        <span className="inline-flex h-9 items-center rounded-full bg-warm-950 px-4 text-[14px] font-medium text-white">Approve raise</span>
      </div>
    </div>
  )
}

const LADDER = [
  { step: 'Verbal warning', when: 'Oct 2 · late twice', bar: 'bg-warm-950', on: true },
  { step: 'Written warning', when: 'Dec 5 · no call, no show', bar: 'bg-warn-500', on: true },
  { step: 'Final warning', when: '', bar: 'bg-warm-200', on: false },
  { step: 'Termination', when: '', bar: 'bg-warm-200', on: false },
]

function RecordsStill() {
  return (
    <div>
      <Head who="sam" title="Sam Ortiz · Records" sub="Barista · Main St" pill={<StatusPill tone="warn">Waiting on Sam</StatusPill>} />
      <div className="grid grid-cols-4 gap-2 px-1">
        {LADDER.map((l) => (
          <div key={l.step}>
            <div className={cn('h-1.5 rounded-full', l.bar)} />
            <div className={cn('mt-2 text-[13.5px] font-semibold', l.on ? 'text-warm-950' : 'text-warm-500')}>{l.step}</div>
            {l.when && <div className="text-[12.5px] text-warm-500">{l.when}</div>}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-warm-200 px-4 py-3.5">
        <div className="text-[15px] font-semibold text-warm-950">Written warning · no call, no show</div>
        <p className="mt-1 text-[14px] leading-relaxed text-warm-600">Sam was scheduled 7:00 AM – 3:00 PM on Saturday and did not call or come in. Luis covered the opening.</p>
        <div className="mt-2.5 flex flex-wrap gap-2 text-[13px]">
          <span className="inline-flex h-[26px] items-center rounded-full bg-warm-100 px-2.5">Shift Sat, Dec 5 attached</span>
          <span className="inline-flex h-[26px] items-center rounded-full bg-warm-100 px-2.5">Signed by Ana</span>
          <span className="inline-flex h-[26px] items-center rounded-full bg-warn-50 px-2.5 text-warn-700">Sam to sign</span>
        </div>
      </div>
      <div className="mt-3 rounded-[14px] bg-warm-50 px-3.5 py-3 text-[14px] leading-snug text-warm-700">
        If someone leaves, the termination record fills in the state’s own paper for you, like New York’s Record of Employment.
      </div>
    </div>
  )
}
