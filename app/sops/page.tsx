import type { Metadata } from 'next'
import { AlertTriangle, CalendarDays, Camera, CheckSquare, Clock, FileText, Flame, Hash, ListChecks, ListTodo, PenLine, Play, ScanLine, Thermometer, Timer, Workflow } from 'lucide-react'
import Hero from '@/components/marketing/Hero'
import SectionHeading from '@/components/marketing/SectionHeading'
import CtaSection from '@/components/marketing/CtaSection'
import PlanBadge from '@/components/marketing/PlanBadge'
import { Phone, SopsPreview, Window } from '@/components/previews'
import FeatureGrid from '@/components/marketing/FeatureGrid'

const description =
  'Checklists, to-dos, logbooks and workflows in Fork: opening and closing checklists that go on the shifts that do them, one-off to-dos kept in lists, temperature, waste and cash logbooks, and repair requests, incidents and expenses that move through stages. Ticked on a phone, with a Summary for each one by location.'

export const metadata: Metadata = {
  title: 'SOPs & Checklists — Fork | Opening and closing checklists, to-dos, temperature, waste and cash logs',
  description,
  alternates: { canonical: '/sops' },
  openGraph: { title: 'SOPs & Checklists — Fork', description, url: 'https://forkhr.com/sops', images: ['/og-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'SOPs & Checklists — Fork', description, images: ['/og-image.png'] },
}

// Operations in the app (December 2026): Checklists · To-dos · Logbook · Workflows, with Inventory,
// Reminders and the App blocker beside them. A checklist has no schedule of its own: it goes on the
// shifts that do it. Equipment was removed; a machine's care is a checklist, a breakdown a repair request.
const pieces = [
  { title: 'Build it once', desc: 'The steps, from a template, from scratch or from a photo of the checklist on your wall.', icon: <FileText className="h-5 w-5" /> },
  { title: 'Put it on shifts', desc: 'Drag it onto the shifts that do it, or onto a template shift so every week has it.', icon: <CalendarDays className="h-5 w-5" /> },
  { title: 'Ticked on the shift', desc: 'Whoever works the shift sees it under their shift. One entry a shop a day, each tick saying who.', icon: <CheckSquare className="h-5 w-5" /> },
]

const kinds = [
  { icon: <ListChecks className="h-4 w-4" />, name: 'Checklists', hint: 'The same steps every shift: opening, closing, the daily clean. On the shifts that do them, or started by hand.', views: 'For everyone, or for some jobs' },
  { icon: <ListTodo className="h-4 w-4" />, name: 'To-dos', hint: 'One task for one person, due by a day and a time. Kept in lists, where a done to-do stays ticked.', views: 'On a shift, or a whole list on shifts' },
  { icon: <Thermometer className="h-4 w-4" />, name: 'Logbook', hint: 'A record of what happened: fridge temperatures, waste, a cash closeout. An answer out of range is flagged.', views: 'Print or export any period' },
  { icon: <Workflow className="h-4 w-4" />, name: 'Workflows', hint: 'Work that moves through your own stages: repair requests, incidents, expenses, projects.', views: 'Table · board' },
]

const templates = ['Café opening & closing', 'Kitchen opening & closing', 'Bar opening & closing', 'Store opening & closing', 'Cleaning', 'Restroom checks', 'Safety walk', 'Waste', 'Cash log', 'Deliveries received', 'Incidents', 'Repair requests', 'Expenses', 'Projects']

const stepTypes = [
  { icon: <CheckSquare className="h-4 w-4" />, name: 'Checkbox', desc: 'Done or not' },
  { icon: <Hash className="h-4 w-4" />, name: 'Number in a range', desc: 'Out of range fails the entry' },
  { icon: <ListChecks className="h-4 w-4" />, name: 'Choice', desc: 'Up to 12 options, one or several' },
  { icon: <Camera className="h-4 w-4" />, name: 'Photo', desc: 'One or several' },
  { icon: <PenLine className="h-4 w-4" />, name: 'Signature', desc: 'Drawn on the phone' },
  { icon: <Timer className="h-4 w-4" />, name: 'Timer', desc: 'Target and elapsed time' },
  { icon: <ScanLine className="h-4 w-4" />, name: 'Scan', desc: 'A QR code or barcode, or one code in particular' },
  { icon: <FileText className="h-4 w-4" />, name: 'Instruction', desc: 'How to do it' },
  { icon: <Flame className="h-4 w-4" />, name: 'Critical control point', desc: 'A fail schedules a recheck and needs a corrective action' },
]

const triggers = [
  { icon: <Clock className="h-4 w-4" />, name: 'On the shifts that do it', desc: 'The opening checklist goes on the opening shifts.' },
  { icon: <CalendarDays className="h-4 w-4" />, name: 'On a template shift', desc: 'Every week built from the template brings it.' },
  { icon: <AlertTriangle className="h-4 w-4" />, name: 'Must be completed', desc: 'Steps left? The last one out is asked before clocking out, and the managers are told.' },
  { icon: <Thermometer className="h-4 w-4" />, name: 'Logbooks and counts too', desc: 'A shift can carry a count list or a logbook that needs an entry.' },
  { icon: <ListTodo className="h-4 w-4" />, name: 'A to-do on a shift', desc: "For whoever works it, due by the shift's end." },
  { icon: <Play className="h-4 w-4" />, name: 'By hand', desc: 'A checklist on no shift is started when it is needed.' },
]

const reports = ['Last 7 days', 'On time', 'Missed', 'Steps left undone', 'Readings out of range', 'Waste', 'Cash', 'Expenses', 'Time in each stage']

export default function SopsPage() {
  return (
    <main className="pt-16">
      <Hero
        crumb={{ label: 'Products', href: '/products', current: 'SOPs & checklists' }}
        plan="premium"
        title="Procedures your team actually follows"
        lede="Opening, closing, temps, waste and to-dos, on the shifts that do them. Same way, every shift, on a phone."
        secondaryHref="#how"
        secondaryLabel="How it works"
        aside={
          <Window title="Fork · Checklists · Opening checklist">
            <SopsPreview />
          </Window>
        }
      />

      <section id="how" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading title="Made once, carried by the shifts" lede="Put the opening checklist on the opening shifts. Change it once and every shift carrying it follows." />
          <FeatureGrid className="mt-12" columns={3} size="lg" items={pieces.map((p, i) => ({ icon: p.icon, title: p.title, desc: p.desc, meta: `0${i + 1}` }))} />
        </div>
      </section>

      <section id="boards" className="scroll-mt-24 border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div className="md:sticky md:top-32">
              <SectionHeading title="Four pages in Operations" lede="Start from a template. Change anything." />
              <div className="mt-8 flex flex-wrap gap-2">
                {templates.map((t) => (
                  <span key={t} className="rounded-full border border-warm-200 bg-white px-3 py-1.5 text-[13px] font-medium text-warm-600">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {kinds.map((k) => (
                <div key={k.name} className="surface surface-hover p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-warm-100 text-warm-700">{k.icon}</span>
                    <h3 className="text-base font-semibold text-warm-950">{k.name}</h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-warm-600">{k.hint}</p>
                  <p className="mt-3 text-[12px] text-warm-400">{k.views}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading title="What a step can ask for" lede="Required, conditional, or limited to a job." />
          <FeatureGrid className="mt-12" columns={3} size="sm" items={stepTypes.map((s) => ({ icon: s.icon, title: s.name, desc: s.desc }))} />
        </div>
      </section>

      <section className="border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <SectionHeading title="It comes with the shift" lede="Fork makes the entry when the shift's day starts, and asks the last one out before they clock out." />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {triggers.map((t) => (
                  <div key={t.name} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warm-100 text-warm-700">{t.icon}</span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-warm-950">{t.name}</h3>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-warm-500">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <Phone>
                <SopsPreview />
              </Phone>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
            <div className="shrink-0 md:max-w-[320px]">
              <div className="flex flex-wrap items-center gap-3">
                <PlanBadge tier="premium" />
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-warm-950">What was missed, where, and what it cost</h2>
              <p className="mt-2 text-sm leading-relaxed text-warm-500">A Summary on every checklist, logbook and workflow, by location, over any period.</p>
            </div>
            <div className="flex flex-1 flex-wrap gap-2 md:border-l md:border-warm-200 md:pl-12">
              {reports.map((r) => (
                <span key={r} className="rounded-full border border-warm-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-warm-700">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection title="Run every shift the same way" lede="Checklists, to-dos, logbooks and workflows are part of Premium. $129 per location, unlimited employees." />
    </main>
  )
}
