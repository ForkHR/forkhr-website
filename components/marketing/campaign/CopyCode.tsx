'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

/** The campaign's code as a chip that copies itself, with "Copied" for a moment after. */
export default function CopyCode({ code, tone = 'light', className }: { code: string; tone?: 'light' | 'dark'; className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // No clipboard (an old browser, a page not in focus): the code is on screen to type.
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `Copied ${code}` : `Copy the code ${code}`}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed font-semibold tracking-wide transition-colors',
        tone === 'dark' ? 'border-white/40 text-white hover:border-white/70' : 'border-warm-400 text-warm-950 hover:border-warm-600',
        className,
      )}
    >
      <span>{code}</span>
      {copied ? <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} /> : <Copy className="h-3.5 w-3.5 shrink-0 opacity-70" />}
      <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  )
}
