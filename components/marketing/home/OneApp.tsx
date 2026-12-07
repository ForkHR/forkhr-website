import { ArrowRight } from 'lucide-react'

/** "One app instead of nine": what most shops keep things in today, and where each lives in Fork. Generic names only, no competitor named. */
const REPLACES: [string, string][] = [
  ['Job board', 'Hiring'],
  ['Paper binder', 'Forms & Documents'],
  ['Training drive', 'Courses'],
  ['Scheduling app', 'Schedule'],
  ['Group chat', 'Messages and Feed'],
  ['Clipboard', 'Checklists'],
  ['Notes app', 'Reviews and check-ins'],
  ['Desk drawer', 'Write-ups and records'],
  ['Vendor texts', 'Orders and vendor chat'],
]

export default function OneApp() {
  return (
    <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {REPLACES.map(([old, now]) => (
        <div key={old} className="flex items-center gap-2.5 border-b border-warm-200 py-3.5 text-[15.5px]">
          <span className="text-warm-400 line-through">{old}</span>
          <ArrowRight className="h-[15px] w-[15px] shrink-0 text-warm-400" />
          <span className="font-semibold text-warm-950">{now}</span>
        </div>
      ))}
    </div>
  )
}
