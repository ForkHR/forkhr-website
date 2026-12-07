'use client'

import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CAMPAIGN, CAMPAIGN_URL, campaignLive } from '@/lib/site'
import CopyCode from './CopyCode'

/*
 * The campaign's bar over the header, on every page (2026-12-07, the owner: "put it in the top of the
 * header as well as a banner"). It sits in the page's flow above everything and scrolls away with it;
 * the fixed header stands on `--promo-top` (the bar's height less how far the page has scrolled, so
 * it slides up to the top as the bar leaves), which the inline style sets for the first paint and
 * this component keeps as the page scrolls. × puts it away for good on this browser
 * (`fork-campaign-hidden:<code>` in localStorage); past `CAMPAIGN.endsOn` it is not drawn.
 */

export const PROMO_BAR_HEIGHT = 40
const HIDDEN_KEY = `fork-campaign-hidden:${CAMPAIGN.code}`

const setTop = (px: number) => document.documentElement.style.setProperty('--promo-top', `${px}px`)

export default function PromoBar() {
  const [shown, setShown] = useState(campaignLive())

  useEffect(() => {
    let hidden = !campaignLive()
    try {
      if (window.localStorage.getItem(HIDDEN_KEY)) hidden = true
    } catch {
      // Storage blocked: the bar shows, and × still hides it for this visit.
    }
    if (hidden) {
      setShown(false)
      setTop(0)
      return
    }
    const onScroll = () => setTop(Math.max(0, PROMO_BAR_HEIGHT - window.scrollY))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!shown) return null

  const hide = () => {
    try {
      window.localStorage.setItem(HIDDEN_KEY, '1')
    } catch {}
    setShown(false)
    setTop(0)
  }

  return (
    <div className="relative z-[51] bg-warm-950 text-white" style={{ height: PROMO_BAR_HEIGHT }}>
      {/* The header's offset for the first paint, before this component has run */}
      <style>{`:root{--promo-top:${PROMO_BAR_HEIGHT}px}`}</style>
      <div className="mx-auto flex h-full max-w-6xl items-center justify-center gap-3 px-10 text-[13.5px] sm:gap-4">
        <span className="truncate">
          <span className="hidden font-semibold sm:inline">{CAMPAIGN.name}: </span>
          <span className="sm:hidden">50% off 3 months</span>
          <span className="hidden sm:inline">{CAMPAIGN.offer} of a paid plan</span>
        </span>
        <CopyCode code={CAMPAIGN.code} tone="dark" className="h-[26px] shrink-0 px-2.5 text-[12.5px]" />
        <Link href={CAMPAIGN_URL} target="_blank" className="group hidden shrink-0 items-center gap-1 font-semibold underline-offset-4 hover:underline md:inline-flex">
          Claim it
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <button
        type="button"
        onClick={hide}
        aria-label="Hide this offer"
        className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
