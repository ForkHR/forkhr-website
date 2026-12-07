import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CAMPAIGN, CAMPAIGN_URL, campaignLive } from '@/lib/site'
import { cn } from '@/lib/utils'
import CopyCode from './CopyCode'

/*
 * The campaign's banner (2026-12-07, the owner: "put it in the top of the header as well as a banner"):
 * `band` is a section of the home page, over the plans; `compact` a row on the pricing page, under its
 * title. The words are lib/site's CAMPAIGN; past CAMPAIGN.endsOn neither is drawn.
 */

// The brand gradient's colours (FORK_GRADIENT in components/visual/GradientCanvas.tsx, a client module, so not imported here)
const GRADIENT = 'linear-gradient(125deg, #1D4ED8, #3B82F6, #7DD3FC, #FDBA74, #F9A8D4)'

export default function CampaignBanner({ variant = 'band', className }: { variant?: 'band' | 'compact'; className?: string }) {
  if (!campaignLive()) return null

  if (variant === 'compact') {
    return (
      <div className={cn('flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-warm-950 px-5 py-4 text-white', className)}>
        <span className="text-[15px]">
          <b className="font-semibold">{CAMPAIGN.name}:</b> <span className="text-warm-300">{CAMPAIGN.offer} of a paid plan.</span>
        </span>
        <CopyCode code={CAMPAIGN.code} tone="dark" className="h-8 px-3 text-[13px]" />
        <Link href={CAMPAIGN_URL} target="_blank" className="group ml-auto inline-flex items-center gap-1 text-[14px] font-semibold underline-offset-4 hover:underline">
          Claim it
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    )
  }

  return (
    <section className={cn('border-b border-warm-100', className)}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="relative grid grid-cols-1 items-center overflow-hidden rounded-[28px] bg-warm-950 text-white lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="relative z-10 p-8 md:p-12">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{CAMPAIGN.name}.</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-warm-300">
              {CAMPAIGN.offer} of a paid plan. Start 2027 with the hiring, the paperwork, the training and the schedule in one app.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={CAMPAIGN_URL}
                target="_blank"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-6 text-base font-medium text-warm-950 transition-colors hover:bg-warm-100"
              >
                Claim 50% off
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CopyCode code={CAMPAIGN.code} tone="dark" className="h-11 px-4 text-[15px]" />
            </div>
            <p className="mt-5 text-sm text-warm-400">Use the code when you sign up, or later in Settings → Plans.</p>
          </div>

          <div className="relative flex min-h-[260px] items-center justify-center self-stretch p-8">
            <div aria-hidden="true" className="absolute inset-0 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] max-lg:[clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)]" style={{ background: GRADIENT }} />
            <div className="relative w-[250px] -rotate-3 rounded-[22px] bg-white p-6 text-warm-950 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)]">
              <div className="text-[13px] font-semibold tracking-wide text-warm-500">{CAMPAIGN.code}</div>
              <div className="mt-2 text-6xl font-semibold leading-none tracking-tight">50%</div>
              <div className="mt-1 text-[15px] text-warm-600">off your first 3 months</div>
              <div className="my-4 border-t-2 border-dashed border-warm-200" />
              <div className="flex items-center justify-between text-[13px] text-warm-500">
                <span>Paid plans</span>
                <span className="font-semibold text-warm-950">2027</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
