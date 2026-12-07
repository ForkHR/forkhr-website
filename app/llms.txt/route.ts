// GET /llms.txt — a map of the site for AI agents (llmstxt.org). Points at the Markdown
// pricing page first, then the pages that describe the product, in plain language.
import { SOLUTIONS } from '@/lib/solutions'
import { GUARANTEE_DAYS, REGISTER_URL, SITE_DESCRIPTION, SUPPORT_EMAIL } from '@/lib/site'
import { articlesLabel, fetchDocsIndex, topicPath, type DocsTopic } from '@/lib/docs'

// Static, rebuilt once an hour: the Docs topics come from the app API (lib/docs.ts)
export const dynamic = 'force-static'
export const revalidate = 3600

const base = 'https://forkhr.com'

const body = (docTopics: DocsTopic[]) => `# Fork

> ${SITE_DESCRIPTION}

Fork is for hourly-staff businesses (coffee shops, bakeries, restaurants, food distributors, retail, gyms, franchises) and the vendors and service providers that supply and maintain them. Ordering from vendors and selling to customers are free. Team tools are priced per location with unlimited employees and a ${GUARANTEE_DAYS}-day money-back guarantee.

## Pricing

- [Pricing as Markdown](${base}/pricing.md): plans, prices, feature availability by plan, billing rules, fees, FAQ.
- [Pricing page](${base}/pricing)

## Products

- [Everything in one place](${base}/products): schedule, timecards, chat, feed, checklists and to-dos, reminders, app blocker, locations, learn, people & HR, performance, hiring, supply, sales, online storefront, surprise bags, email marketing, reports, and Sauce, the AI assistant.
- [SOPs & checklists](${base}/sops): Operations on Premium: checklists (opening, closing, cleaning) that go on the shifts that do them, ticked by whoever works the shift, one entry per shop per day, with "Must be completed" asking the last person out before they clock out and telling the managers what was left; to-dos (one task for one person, for anyone at a location, or for a shift, due by a day and time, kept in to-do lists where a done one stays ticked; a whole list can go on shifts); logbooks for temperatures, waste and cash; workflows that move through stages (repair requests, incidents, expenses); count lists and logbooks can go on shifts too; a Summary on each checklist, logbook and workflow. There is no Equipment page: a machine's regular care is a checklist, its readings a logbook, a breakdown a repair request.
- [Reminders](${base}/reminders): reminders that read the schedule and the time clock: the evening before a shift, an hour before, a nudge to clock out for anyone still clocked in (these three on every plan with Scheduling); on Premium, your own reminders around a shift, a break or at a set time, by push, email or an in-app alarm that waits for an answer, with a history of who answered what, and questions whose answers are saved as a log's entry.
- [App blocker](${base}/app-blocker): blocks the kinds of apps a company picks (social media, games, video and streaming, shopping, news, or apps by name) on staff phones during scheduled shifts and/or while clocked in; free on breaks; a five-minute unlock three times a shift with a reason; Phone, Messages, Maps, the camera and Fork are never blocked; each person agrees to a notice on their own phone first; managers see who has it on and each blocked app opened at work, nothing else about the phone. Premium.
- [Locations](${base}/locations): Guest pages, a guest page for each location (review, directions, call, Wi-Fi, hiring and custom buttons) opened by QR codes, each with its own short address, with scans, clicks and button presses counted (free); codes that open a shop's Google review form, with no review gating (Fork does not read or answer reviews); customer surveys by public link with low-rating alerts to the shop's manager (Pro); New York City health inspection results with a notification for each new one (Essential, New York City only).
- [Performance reviews](${base}/performance): reviews written beside the record Fork already keeps (attendance, shift flags, shift work, checklists, training, recognition); automatic 90-day and anniversary reviews; self reviews on a phone; raises approved and applied to the pay rate; teammate feedback and anonymous manager feedback; check-ins, goals and notes. On the Pro plan; improvement plans on Premium.
- [Sell through Fork](${base}/sales): catalog, customers, orders, delivery routes, invoices paid online by card or US bank transfer; customers need no account.
- [Online storefront](${base}/storefront): a seller's catalog as a public page at app.forkhr.com/v/<address>: shelves by category, a page per product (brand, origin, storage, ingredients, allergens, nutrition facts), search, a cart that knows the minimum; customers on Fork sign in and order on their terms, anyone else checks out as a guest and pays by card; views, most viewed items and searches that found nothing. Free; guest card payments carry the online payment fee.
- [Surprise bags](${base}/surprise-bags): a shop sells bags of what did not sell today from its own public page (app.forkhr.com/grab/<address>), reached by its QR code, its guest page's button or its own links; customers reserve, pay by card, Apple Pay or Google Pay with no app or account, get a 4-character code by email and pick up in the shop's window the same day; the people on shift who handle orders get a push; each bag has its contents, diet and allergens, price and what it is worth, the days and pickup window, a count a day per location changed with a tap, sales opening and closing times and a free-cancel cut-off (2 hours before pickup by default); paid straight into the shop's own Stripe account. On every plan, Free included; Fork keeps 5% of the bags and the customer pays a $1.49 service fee; Stripe's processing fee is the shop's. Not a marketplace: Fork lists the bags nowhere else.
- [Email marketing](${base}/email-marketing): a business emails the people who asked to hear from it: guests who join from a Wi-Fi password box or a Get updates box on its guest page or a box on its surprise bag checkout, plus its wholesale customers, storefront customers and vendors brought in with Sync contacts, imports and contacts added by hand; emails built from blocks (heading, text, image, button, offer, hours and address, social links), sent now or scheduled, with a test to yourself; Sauce, the AI assistant, drafts an email on Premium and never sends; six automations (welcome a guest, a week later, surprise bags are up, welcome a wholesale customer, a wholesale customer with no order in 30 days, thanks after a first storefront order); per email: delivered, opened (about), clicked with each link, unsubscribed and bounced. Every email carries the business address and an Unsubscribe link; a person's own unsubscribe cannot be undone by the business. On every plan: 100 emails a month on Free, 500 on Essential, 1,500 on Pro, 3,000 on Premium for the whole company; packs of 1,000 for $5, 5,000 for $20, 20,000 for $60. Web only (no mobile app screen); no SMS.
- [Service providers](${base}/service-providers): service calls for repair and maintenance companies; technician visits with photos, parts, time on site and a signature; maintenance contracts; one call or a month of calls on one invoice paid online; customers need no account.
- [Supply](${base}/supply): order from vendors, standing orders, vendor chat with email bridge, stock counts (count lists with par levels, due on the shifts that carry them).
- [Hiring](${base}/hiring): public job board, screening questions, AI resume scan, pipeline to onboarding.
- [Sauce, the AI assistant](${base}/ai-assistant): answers from the café's own schedule, stock, timecards and policies, and gets shifts, orders and write-ups ready for a person to confirm.

## Docs

- [Fork Docs](${base}/docs): how every part of Fork works on the web and in the app, one page per article: what it is, which plan has it, where to find it, who can use it, the steps, and common questions.
${docTopics.map((t) => `- [${t.label}](${base}${topicPath(t.key)}): ${t.description}${t.description ? ' · ' : ''}${articlesLabel(t.articles.length)}`).join('\n')}

## Solutions

- [All solutions](${base}/solutions): by kind of business and by job to be done.

## Solutions by business

${SOLUTIONS.filter((s) => s.kind === 'business')
  .map((s) => `- [${s.menuLabel}](${base}/solutions/${s.slug}): ${s.description}`)
  .join('\n')}
- [Franchises](${base}/solutions/franchise): the same procedures, training and schedules at every unit.

## Solutions by need

${SOLUTIONS.filter((s) => s.kind === 'need')
  .map((s) => `- [${s.menuLabel}](${base}/solutions/${s.slug}): ${s.description}`)
  .join('\n')}
- [Compliance & HR records](${base}/solutions/compliance): signed forms, acknowledged policies, contracts, violation and termination records.
- [Labor & food cost control](${base}/solutions/operational-efficiency): checklists, stock counts and labor against sales.
- [Multi-location](${base}/solutions/multi-location): one plan, one login, every site side by side.
- [Employee retention](${base}/solutions/employee-retention): fair schedules, recognition, surveys and training.

## Company

- [About](${base}/about)
- [FAQ](${base}/faq)
- [Request a demo](${base}/demo): a form (work email, name, phone, organization, state, number of locations, business type); someone from Fork replies by email to set up a time.
- [For vendors](${base}/vendors): a form for a supplier or service company that wants to be listed on the Fork marketplace (what they supply and where); Fork replies by email. A vendor can also sign up directly and list its storefront.
- [Sign up](${REGISTER_URL})
- Support: ${SUPPORT_EMAIL}
- Apps: iOS and Android (links on every page footer)
`

export async function GET() {
  // No topic lines when the API cannot be reached; the link to /docs stays
  const docs = await fetchDocsIndex()
  return new Response(body(docs ? docs.sections.flatMap((s) => s.topics) : []), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
