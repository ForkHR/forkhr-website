import type { Metadata } from 'next'
import Link from 'next/link'
import { EyeOff, Lock, MailCheck, RefreshCw, ShieldCheck, ShoppingBag, Store, Truck, Undo2, Users } from 'lucide-react'
import Hero from '@/components/marketing/Hero'
import SectionHeading from '@/components/marketing/SectionHeading'
import FeatureRow from '@/components/marketing/FeatureRow'
import FeatureGrid from '@/components/marketing/FeatureGrid'
import IllustrationFrame from '@/components/marketing/IllustrationFrame'
import CtaSection from '@/components/marketing/CtaSection'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { MarketingPreview, Window } from '@/components/previews'
import { MARKETING_ALLOWANCE, MARKETING_PACKS, TIERS } from '@/lib/catalog'
import { EMAIL_MARKETING } from '@/lib/illustrations'

const n = (value: number) => value.toLocaleString('en-US')
const allowanceLine = `${n(MARKETING_ALLOWANCE.free)} emails a month on Free, up to ${n(MARKETING_ALLOWANCE.premium)} on Premium`
const packsLine = MARKETING_PACKS.map((p) => `${n(p.emails)} for $${p.price}`).join(', ')

const description = `Email marketing in Fork: guests join from your Wi-Fi, your location page or a surprise bag checkout; write emails from blocks or let Sauce draft them; automations that welcome new guests; and what each email brought in. On every plan, ${allowanceLine}.`

export const metadata: Metadata = {
  title: 'Email marketing — Fork | Email your regulars from the app you run on',
  description,
  alternates: { canonical: '/email-marketing' },
  openGraph: { title: 'Email marketing on Fork: bring your regulars back', description, url: 'https://forkhr.com/email-marketing', images: ['/og-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Email marketing on Fork: bring your regulars back', description, images: ['/og-image.png'] },
}

const [join, write, inbox, automations, numbers] = EMAIL_MARKETING

// Marketing in the app (the app repo's docs/marketing-api.md and backend/assets/knowledgeBase/marketing.js
// are what this page may claim). Not claimed, because it is not built: SMS, A/B tests, segments beyond
// kind, source, location and tag, sending from your own domain, a Marketing screen in the phone app,
// connecting to another email tool (a sheet is imported), counting walk-in sales.
const kinds = [
  { icon: <Users className="h-4 w-4" />, title: 'Guests', desc: 'People who signed up on your Wi-Fi, your location page or a surprise bag checkout, and anyone you added or imported.' },
  { icon: <Store className="h-4 w-4" />, title: 'Wholesale customers', desc: 'The businesses you sell to in Fork, brought in by Sync contacts.' },
  { icon: <ShoppingBag className="h-4 w-4" />, title: 'Storefront customers', desc: 'People who ordered from your online storefront without an account.' },
  { icon: <Truck className="h-4 w-4" />, title: 'Vendors', desc: 'The businesses you buy from, for the news that is for them too.' },
]

const promises = [
  { icon: <MailCheck className="h-4 w-4" />, title: 'Only people who asked', desc: 'Sign-ups are typed by the person, an import asks you to confirm they asked, and customers join only once you switch on Sync contacts.' },
  { icon: <Undo2 className="h-4 w-4" />, title: 'Their choice stands', desc: 'Unsubscribe takes effect at once, scheduled emails and automations included. Nobody in your company can subscribe them again.' },
  { icon: <Lock className="h-4 w-4" />, title: 'A spam report stays with you', desc: 'It marks the contact in your list and never stops that person’s order receipts or password resets.' },
  { icon: <EyeOff className="h-4 w-4" />, title: 'Nothing about the click', desc: 'Fork keeps which link was pressed and when. No network address, no browser.' },
]

const steps = [
  { n: '1', title: 'Check your address', desc: 'Every email carries your street address at its foot. Fork uses your first location’s unless you type another in Marketing settings.' },
  { n: '2', title: 'Open the door', desc: 'Switch on Ask for an email first on your page’s Wi-Fi, or add Get updates. Sell to businesses? Switch on Sync contacts.' },
  { n: '3', title: 'Send your first email', desc: 'Start from Announcement, Offer or New item, or ask Sauce. Switch on Welcome a guest so new people hear from you.' },
]

const faqs = [
  {
    q: 'What does it cost?',
    a: `Marketing is on every plan, Free included, and one email to one person uses one. Each month your company gets ${TIERS.map((t) => `${n(MARKETING_ALLOWANCE[t.key])} on ${t.name}`).join(', ')}, however many locations you have. Past that an owner buys a pack: ${packsLine}. Bought emails never expire.`,
  },
  { q: 'Do I need my own email domain?', a: 'No. Emails go out from Fork’s sending address with your business’s name, so there is nothing to set up. Replies go to the address you choose in Marketing settings.' },
  {
    q: 'Can I bring my list from another email tool?',
    a: 'Yes. Export it as a sheet and import the .csv or .xlsx: Fork reads the Email, Name and Tags columns and tells you who it left out and why. Only import people who asked to hear from you; you tick that they did before it goes in.',
  },
  { q: 'Will syncing my customers email them?', a: 'No. Sync contacts adds them to your contacts and sends nothing. They get an email when you send one, or when an automation you switched on writes to them. The first sync welcomes nobody.' },
  { q: 'Do order and invoice emails count?', a: 'No. Order, invoice and receipt emails are not marketing: they use none of your emails and still reach someone who unsubscribed from your news.' },
  {
    q: 'What does Orders after count?',
    a: 'Orders made through Fork in the 7 days after an email by the people it reached: a surprise bag paid with the address it went to, or an order from a customer you synced. A walk-in paying at the counter is not in it. It says what happened after, not why.',
  },
  { q: 'Can Sauce write and send emails for me?', a: 'Sauce, the AI assistant, writes a draft on Premium from a line or two about what the email is for, using your business’s name, addresses and hours and nothing it was not told. Sending is always a person’s own button.' },
  { q: 'Is there a Marketing screen in the phone app?', a: 'No. Contacts, emails, automations and their numbers are on the web, at app.forkhr.com.' },
  { q: 'Can I send text messages?', a: 'Not yet. Marketing sends email only.' },
  {
    q: 'What about the law?',
    a: 'Fork puts your address and an Unsubscribe link on every email and honours an unsubscribe at once, as US law asks. Customers and vendors you sync start out subscribed, which US law allows; a business in Canada or Europe should weigh its own rules before switching the sync on.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function EmailMarketingPage() {
  return (
    <main className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Hero
        crumb={{ label: 'Products', href: '/products', current: 'Email marketing' }}
        plan="free"
        title="Bring your regulars back, by email"
        lede="Guests join from your Wi-Fi, your location page or a surprise bag order. Write an email from blocks or let Sauce draft it, send it to the people who asked, and see who opened, clicked and ordered after."
        secondaryHref="#join"
        secondaryLabel="Follow one email"
        note={`On every plan: ${allowanceLine}. More from $${MARKETING_PACKS[0].price} for ${n(MARKETING_PACKS[0].emails)}.`}
        aside={
          <Window title="Fork · Marketing">
            <MarketingPreview />
          </Window>
        }
      />

      <FeatureRow
        id="join"
        badge="New"
        plan="free"
        title="Guests join while they're in your shop"
        lede="Ask for an email before showing the Wi-Fi password, put a Get updates box on your location page, or let surprise bag customers tick a box at checkout. Everyone who joins asked to hear from you."
        bullets={['Wi-Fi asks for an email first, required or with a Skip', 'Get updates with your own heading and button', 'Each contact says where they joined, down to the code they scanned']}
        preview={<IllustrationFrame illustration={join} />}
        previewTitle={join.title}
        frame="none"
        href="/locations"
        hrefLabel="About location pages and QR codes"
      />

      <FeatureRow
        id="write"
        className="bg-warm-50"
        flip
        plan="free"
        title="Write it from blocks, or ask Sauce"
        lede="A heading, text, a photo, a button, an offer, your hours and address: pick blocks and fill them in. Or tell Sauce what the email is about, and it drafts one from your own facts, never a price you didn't give it."
        bullets={['Each person’s first name, filled in as it leaves', 'Desktop and phone views, and a test to yourself', 'Send now, or schedule it for later']}
        preview={<IllustrationFrame illustration={write} />}
        previewTitle={write.title}
        frame="none"
        href="/ai-assistant"
        hrefLabel="Sauce drafts on Premium"
      />

      <FeatureRow
        id="inbox"
        plan="free"
        title="In their inbox, under your name"
        lede="Emails carry your business's name and colour and go out from Fork's sending address, so there is no domain to set up. Replies land in your own inbox."
        bullets={['Your address and an Unsubscribe link on every email', 'Leaving takes effect at once, and only they can undo it', 'Order and invoice emails still reach someone who left']}
        preview={<IllustrationFrame illustration={inbox} />}
        previewTitle={inbox.title}
        frame="none"
      />

      <FeatureRow
        id="automations"
        className="bg-warm-50"
        flip
        plan="free"
        title="Set it once, and it writes when it should"
        lede="Six automations send your own emails when something happens. Each starts as a short email in your name, and stays off until you switch it on."
        bullets={['Welcome a new guest, and write again a week later', 'Tell the people who asked when today’s surprise bags are up', 'Check in with a wholesale customer quiet for 30 days']}
        preview={<IllustrationFrame illustration={automations} />}
        previewTitle={automations.title}
        frame="none"
        href="/surprise-bags"
        hrefLabel="About surprise bags"
      />

      <FeatureRow
        id="numbers"
        plan="free"
        title="See what each email brought in"
        lede="Delivered, opened, clicked and the orders made through Fork in the week after, beside every person it went to and what they did."
        bullets={['Which link each person pressed', 'Who clicked, by where they joined', 'Opens marked “about”, because mail apps don’t report them reliably']}
        preview={<IllustrationFrame illustration={numbers} />}
        previewTitle={numbers.title}
        frame="none"
      />

      <section id="contacts" className="scroll-mt-24 border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading title="Everyone who asked, in one list" lede="Each address is on the list once. Fork reads its kind from where it came from, and an email can go to one kind, a location or a tag." />
          <FeatureGrid className="mt-12" columns={4} items={kinds} />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <div className="surface flex items-start gap-4 p-5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
                <RefreshCw className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-warm-950">Sync contacts</h3>
                <p className="mt-1 text-sm leading-relaxed text-warm-500">
                  Brings in the customers and vendors you already work with in Fork, then adds new ones by itself. It never subscribes anyone again or brings back someone you removed.
                </p>
              </div>
            </div>
            <div className="surface flex items-start gap-4 p-5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-warm-950">Import and export</h3>
                <p className="mt-1 text-sm leading-relaxed text-warm-500">
                  Bring in a .csv or .xlsx of people who asked to hear from you, with tags. Export the list as a sheet whenever you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid items-start gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <div>
              <SectionHeading title="Emails come with every plan" lede="One email to one person uses one. The month’s emails are your company’s, however many locations you have." />
              <div className="mt-8 overflow-hidden rounded-2xl border border-warm-200 bg-warm-50">
                <div className="px-5 pt-4 text-[13px] font-semibold text-warm-500">Each month, with your plan</div>
                <dl className="divide-y divide-warm-200/70 px-5 pb-2">
                  {TIERS.map((t) => (
                    <div key={t.key} className="flex items-baseline justify-between gap-6 py-2.5 text-[15px]">
                      <dt className="text-warm-600">
                        {t.name}
                        {t.price > 0 && <span className="ml-2 text-[13px] text-warm-400">${t.price}/location</span>}
                      </dt>
                      <dd className="font-semibold tabular-nums text-warm-950">{n(MARKETING_ALLOWANCE[t.key])} emails</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="surface divide-y divide-warm-100">
              <div className="px-6 pb-2 pt-5 text-[13px] font-semibold text-warm-500">More when you need them</div>
              {MARKETING_PACKS.map((p) => (
                <div key={p.emails} className="flex items-center justify-between gap-6 px-6 py-5">
                  <div>
                    <div className="text-[15px] font-medium text-warm-950">{n(p.emails)} emails</div>
                    <div className="text-sm text-warm-500">${((p.price / p.emails) * 1000).toFixed(2)} per 1,000 · never expire</div>
                  </div>
                  <div className="shrink-0 text-2xl font-semibold tracking-tight text-warm-950">${p.price}</div>
                </div>
              ))}
              <div className="space-y-2 px-6 py-4 text-sm text-warm-500">
                <p>Top up by itself: the pack is bought again when fewer than 200 are left, up to the most you set for a month.</p>
                <p>A test to yourself, an email that could not be sent and every order or invoice email use none.</p>
              </div>
              <div className="flex items-center gap-2 px-6 py-4 text-sm text-warm-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-forest-600" /> Paid up front with a card your business keeps for Fork, never added to your invoice later.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fair" className="scroll-mt-24 border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <SectionHeading title="Fair to the people on your list" lede="How Fork treats every address you email, whatever you set." />
            <div className="grid gap-4 sm:grid-cols-2">
              {promises.map((p) => (
                <div key={p.title} className="surface flex items-start gap-4 p-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">{p.icon}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-warm-950">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-warm-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="setup" className="scroll-mt-24 border-b border-warm-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeading title="Your first email this week" lede="Marketing is on for every company. Emails start from your company's name, logo and colour." />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="surface p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-warm-950 text-[14px] font-semibold text-white">{s.n}</span>
                <h3 className="mt-4 text-[17px] font-semibold tracking-tight text-warm-950">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-warm-600">{s.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-sm text-warm-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-forest-600" /> Four job permissions: View marketing, Manage contacts, Write emails and Send emails. Buying emails and the settings stay with owners.
          </p>
          <p className="mt-2 text-sm text-warm-500">
            Want customers to find you first?{' '}
            <Link href="/locations" className="font-medium text-forest-600 hover:text-forest-700">
              See location pages and QR codes
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-warm-100 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <SectionHeading title="About email marketing" lede="Anything else: support@forkhr.com" />
            <Accordion type="single" collapsible className="w-full border-t border-warm-100">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="border-warm-100 last:border-b">
                  <AccordionTrigger className="py-5 text-left text-base font-medium text-warm-950 hover:text-warm-600 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-warm-600">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CtaSection
        title="Put the sign-up on your counter today"
        lede={`Marketing is on every plan, Free included, with ${n(MARKETING_ALLOWANCE.free)} emails a month to start.`}
        secondaryHref="/pricing"
        secondaryLabel="Compare plans"
      />
    </main>
  )
}
