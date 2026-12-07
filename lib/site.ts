// Shared marketing constants. Keep copy about the commercial model here so every page says
// the same thing: there is no trial any more — ordering & selling are free, paid plans are
// per location with a money-back guarantee (mirrors backend/config/billingConfig.js).

export const APP_URL = 'https://app.forkhr.com'
/** The app's API: the supplier directory is read from it (lib/suppliers.ts) and the site's forms are sent to it (lib/leads.ts). */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || `${APP_URL}/api`).replace(/\/$/, '')
export const REGISTER_URL = `${APP_URL}/register`
export const LOGIN_URL = `${APP_URL}/login`
/**
 * The app's sign-up carrying what the page already knows: `use` preselects a use on its
 * "What will you use Fork for?" screen (workplace, purchasing, sales; several with commas),
 * `plan` the tier its plan screen opens on, `promo` a promo code for its code box (the app's
 * pages/auth/Register.jsx fills it in from ?promo=).
 */
export const registerUrl = ({ use, plan, promo }: { use?: string; plan?: string; promo?: string } = {}) => {
  const q = new URLSearchParams()
  if (use) q.set('use', use)
  if (plan) q.set('plan', plan)
  if (promo) q.set('promo', promo)
  const s = q.toString()
  return s ? `${REGISTER_URL}?${s}` : REGISTER_URL
}
export const JOBS_URL = 'https://jobs.forkhr.com/'
export const SUPPORT_EMAIL = 'support@forkhr.com'

export const APP_STORE_URL = 'https://apps.apple.com/us/app/fork-hr-scheduling/id6754656709'
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.forkhr.fork'

export const GUARANTEE_DAYS = 30
export const REFERRAL_REWARD_MONTHS = 1
/**
 * Platform fee on invoices paid online, in basis points: 1% (the owner's figure, 2026-11-11; the
 * site said 0.5% until then). Every page's fee line reads this. What a seller is actually charged
 * is the API's `PLATFORM_FEE_BPS_DEFAULT` (backend/config/paymentsConfig.js, 100 in code since
 * 2026-11-15 unless the server's environment sets it): keep the two the same. Since that date a
 * vendor's payments are direct charges on its own Stripe account, so Stripe bills the vendor its
 * processing fee itself and Fork keeps only this fee, as the pages say.
 */
export const PLATFORM_FEE_BPS = 100

export const CTA_PRIMARY = 'Get started free'
/** The link to /demo (the Request a demo form), worded the same in the header, the footer and on the pages. */
export const CTA_DEMO = 'Request a demo'
export const DEMO_PATH = '/demo'
/** The form for a supplier or service company that wants to be on the marketplace. */
export const VENDORS_PATH = '/vendors'
export const CTA_NOTE = `Free for ordering & selling · Paid plans from $39 per location · ${GUARANTEE_DAYS}-day money-back guarantee`

export const SEGMENTS = [
  'Coffee shops',
  'Bakeries',
  'Restaurants',
  'Food distributors',
  'Service providers',
  'Retail stores',
  'Hotels',
  'Gyms & studios',
  'Franchises',
]

export const SITE_TAGLINE = 'One app for the team, the shifts and the money. Free to order and sell.'

export const SITE_DESCRIPTION =
  'Fork runs the whole business from one app: schedules, timecards, chat and performance reviews for your team, checklists, to-dos and a feed that keep every shift consistent, orders to your vendors and invoices to your customers, even when they are not on Fork.'

/**
 * The campaign the site's top bar and banner carry (2026-12-07, the owner: a 2027 campaign, 50% off the
 * first 3 months, code BETTERCAFE27; the coupon and its promotion code are made in Fork's Stripe account).
 * The app applies it: a code entered before the first payment waits and starts with the first paid
 * month (the app's backend/utils/promoCodes.js), which is why the words say "your first 3 months of a
 * paid plan". `endsOn` (YYYY-MM-DD, the last day it shows, on New York's clock) takes the bar and the
 * banner down by themselves; null shows them until it is changed. Keep it to the promotion code's own
 * end date in Stripe, or the site will offer a code the app turns down.
 */
export const CAMPAIGN = {
  code: 'BETTERCAFE27',
  name: 'New year, better café',
  offer: '50% off your first 3 months',
  endsOn: '2027-01-31' as string | null,
}

/** Whether the campaign still shows today. */
export const campaignLive = (now = new Date()) => {
  if (!CAMPAIGN.endsOn) return true
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now)
  return today <= CAMPAIGN.endsOn
}

/** Sign-up with the campaign's code already in the code box. */
export const CAMPAIGN_URL = registerUrl({ promo: CAMPAIGN.code })
