import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowLeftRight, BarChart3, ClipboardCheck, Copy, LayoutTemplate, LockKeyhole, Move, MousePointerClick, PencilLine, ShieldCheck, Truck, Users } from 'lucide-react'
import SectionHeading from '@/components/marketing/SectionHeading'
import PricingTeaser from '@/components/marketing/PricingTeaser'
import CtaSection from '@/components/marketing/CtaSection'
import FeatureGrid from '@/components/marketing/FeatureGrid'
import HomeHero from '@/components/marketing/home/HomeHero'
import PeopleSteps from '@/components/marketing/home/PeopleSteps'
import WeekBuilder from '@/components/marketing/home/WeekBuilder'
import FeedAndChat from '@/components/marketing/home/FeedAndChat'
import VendorTrio from '@/components/marketing/home/VendorTrio'
import SauceVsClicks, { SAUCE_ASKS } from '@/components/marketing/home/SauceVsClicks'
import OneApp from '@/components/marketing/home/OneApp'
import CampaignBanner from '@/components/marketing/campaign/CampaignBanner'

/*
 * The home page, "Hire. Train. Schedule. Grow." (2026-12-07: the owner picked "A, take two" and the
 * page under it from the sketches on https://claude.ai/artifact/XQqaJTdSdXuBKbepuVfMud, round five).
 * The story in the order the owner tells it: the people, hire to grow (the hero and the five parts),
 * the week (the schedule), the team talking (feed and chat), the vendors, then Sauce on top of all of
 * it, "one app instead of nine", pricing.
 *
 * Gone on purpose, do not bring back: "The café app you can talk to." (it said you could talk to it,
 * not what it does), "One sentence instead of five screens" (now the Sauce section, with the screens
 * drawn), "It lands where everyone looks" and its calendar (the web app has no Calendar page since
 * 2026-12-06), the café's day timeline, the product suite and the setup steps.
 */
const TITLE = 'Fork — Hire, train, schedule and grow your team in one app'
const DESCRIPTION =
  'Fork is the team app for cafés, restaurants and shops: hiring and paperwork, training, schedules and the time clock, reviews and write-ups, the team feed and chat, and free ordering from your vendors. Sauce, the AI assistant, does any of it when you ask.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://forkhr.com', images: ['/og-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-image.png'] },
}

const schedulePoints = [
  { icon: <Move className="h-5 w-5" />, title: 'Drag and drop', desc: 'Move one shift or a whole selection, to another day or another person.' },
  { icon: <LayoutTemplate className="h-5 w-5" />, title: 'Templates and auto-schedule', desc: 'Drop a template on a week, or let it build the weeks ahead by itself.' },
  { icon: <Copy className="h-5 w-5" />, title: 'Copy and paste', desc: 'Copy a day, a row or a week and paste it where you’re looking.' },
  { icon: <PencilLine className="h-5 w-5" />, title: 'Bulk edit', desc: 'Change hours, position, notes or people on every picked shift at once.' },
  { icon: <ClipboardCheck className="h-5 w-5" />, title: 'Work on the shift', desc: 'Checklists, stock counts, logbooks and to-dos go with the shift.' },
  { icon: <Truck className="h-5 w-5" />, title: 'Deliveries on the day', desc: 'Each vendor’s picture on the day its order arrives.' },
  { icon: <ArrowLeftRight className="h-5 w-5" />, title: 'Trades, open shifts, time off', desc: 'Every request in one panel, with who’s available.' },
  { icon: <BarChart3 className="h-5 w-5" />, title: 'Labor against sales', desc: 'What the week costs as you build it, beside your Square sales.' },
]

const trust = [
  { icon: <MousePointerClick className="h-5 w-5" />, title: 'Nothing happens until you tap', desc: 'Sauce gets it ready on a card. Only your tap saves the shift or places the order.' },
  { icon: <Users className="h-5 w-5" />, title: 'It follows each person’s job', desc: 'A barista can ask for time off. Only a manager can move someone’s shift.' },
  { icon: <LockKeyhole className="h-5 w-5" />, title: 'Only your company’s data', desc: 'It reads what the person asking could open themselves, nothing more.' },
  { icon: <ShieldCheck className="h-5 w-5" />, title: 'Drafts stay drafts', desc: 'Write-ups, policies and updates it writes wait for you to publish them.' },
]

export default function Home() {
  return (
    <main className="pt-16">
      <HomeHero />

      {/* The people, hire to grow */}
      <section id="people" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading
            title="Everything about the people who work for you"
            lede="Each step happens in Fork, and what it leaves behind stays in the person’s file: the application, the signed forms, the courses, the reviews, the write-ups."
          />
          <div className="mt-10 md:mt-12">
            <PeopleSteps />
          </div>
        </div>
      </section>

      {/* The week */}
      <section id="schedule" className="scroll-mt-24 border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-3xl font-semibold tracking-tight text-warm-950 md:text-4xl">Build the week by dragging it together</h2>
            <p className="text-lg leading-relaxed text-warm-600">
              Drop a template on an empty week, drag four shifts at once, copy last week and paste it here. The opening checklist rides on the shift, deliveries show on the day they arrive, and every phone has it when you publish.
            </p>
          </div>
          <div className="mt-12">
            <WeekBuilder />
          </div>
          <FeatureGrid className="mt-14 md:mt-16" columns={4} size="sm" items={schedulePoints} />
        </div>
      </section>

      {/* The team talking */}
      <section id="feed" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading
            title="A feed your team actually opens"
            lede="Shout-outs with badges, birthdays and work anniversaries, course badges the day they’re earned, and updates people confirm they’ve read. The chat sits next to it: the whole crew, small groups and every vendor, in one list."
          />
          <div className="mt-12">
            <FeedAndChat />
          </div>
        </div>
      </section>

      {/* The vendors */}
      <section id="vendors" className="scroll-mt-24 border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-3xl font-semibold tracking-tight text-warm-950 md:text-4xl">Order from every vendor, in the same app</h2>
            <p className="text-lg leading-relaxed text-warm-600">
              Free on every plan, whether your vendors use Fork or not. Count on the closing shift, order what’s low, shop a roaster’s own store, and keep a thread with each vendor next to its orders.
            </p>
          </div>
          <div className="mt-12">
            <VendorTrio />
          </div>
          <p className="mt-8 text-[15px] text-warm-600">
            Sell to cafés and restaurants?{' '}
            <Link href="/sales" className="inline-flex items-center gap-1 font-semibold text-warm-950 underline underline-offset-4 hover:text-forest-700">
              Your own store, routes and invoices, free
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </p>
        </div>
      </section>

      {/* Sauce */}
      <section id="sauce" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading
            title="Or skip the clicks. Ask Sauce."
            lede="Type what you need the way you’d text a manager. Sauce fills in the shift, the order or the write-up and shows it to you on a card. Nothing happens until you tap the button."
          />
          <div className="mt-12">
            <SauceVsClicks />
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-2">
            <span className="mr-1.5 text-sm text-warm-500">Also ask it to</span>
            {SAUCE_ASKS.map((a) => (
              <span key={a} className="inline-flex h-9 items-center rounded-full border border-warm-200 bg-white px-3.5 text-sm text-warm-700">
                {a}
              </span>
            ))}
          </div>
          <div className="mt-14 border-t border-warm-100 pt-12">
            <FeatureGrid columns={4} items={trust} />
          </div>
          <p className="mt-10 text-sm text-warm-500">
            Sauce comes with Premium.{' '}
            <Link href="/ai-assistant" className="font-medium text-warm-950 underline underline-offset-4 hover:text-forest-700">
              More about Sauce
            </Link>
          </p>
        </div>
      </section>

      {/* One app */}
      <section className="border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeading title="One app instead of nine" />
          <div className="mt-8">
            <OneApp />
          </div>
        </div>
      </section>

      <CampaignBanner />
      <PricingTeaser />
      <CtaSection title="Bring your team into one app" lede="Ordering from vendors is free from day one. Add the schedule, the paperwork and the rest when you’re ready." />
    </main>
  )
}
