import { BadgeCheck } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { ProductTile, StatusPill, type Art } from './homeBits'

/*
 * The vendors, three cards: the closing count with what is under par and Order what's low, a
 * roaster's own store on Fork (a bag of espresso, cups printed with the café's logo and a proof to
 * approve), and Bluebird Dairy, not on Fork, answering by email in the same thread as its order.
 */

const STOCK: { art: Art; tint: string; name: string; level: number; count: string }[] = [
  { art: 'milk_carton', tint: '#EEF4FB', name: 'Oat milk', level: 30, count: '2 of 6' },
  { art: 'cup_paper', tint: '#F5EFE8', name: '12 oz cups', level: 18, count: '1 of 5' },
  { art: 'syrup_amber', tint: '#FBF1E4', name: 'Caramel syrup', level: 40, count: '2 of 5' },
]

const card = 'rounded-[22px] bg-white p-5 shadow-[0_0_0_1px_rgba(27,26,25,0.07)]'

export default function VendorTrio() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className={card}>
        <div className="text-[13px] text-warm-500">Closing count · Main St</div>
        <div className="mt-1 text-[18px] font-semibold text-warm-950">3 items under par</div>
        {STOCK.map((s) => (
          <div key={s.name} className="flex items-center gap-3 border-b border-warm-100 py-3">
            <ProductTile art={s.art} tint={s.tint} />
            <div className="min-w-0 flex-1">
              <div className="text-[14.5px] font-semibold text-warm-950">{s.name}</div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-warm-100">
                <div className="h-full bg-warn-500" style={{ width: `${s.level}%` }} />
              </div>
            </div>
            <span className="text-[13px] tabular-nums text-warm-600">{s.count}</span>
          </div>
        ))}
        <div className="mt-3.5 flex h-10 items-center justify-center rounded-full bg-warm-950 text-[14.5px] font-medium text-white">Order what’s low · 3</div>
      </div>

      <div className={card}>
        <div className="flex items-center gap-2.5">
          <ProductTile art="coffee_beans" tint="#F5EFE8" />
          <div>
            <div className="flex items-center gap-1 text-[15px] font-semibold text-warm-950">
              Northside Roasters
              <BadgeCheck className="h-4 w-4 fill-forest-600 text-white" aria-label="Verified" />
            </div>
            <div className="text-[12.5px] text-warm-500">Their store on Fork · delivers Tue and Fri</div>
          </div>
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-[14px] bg-warm-50 p-2.5">
            <div className="flex h-[84px] items-center justify-center rounded-[10px] bg-[#F5EFE8]">
              <Image src="/product-art/coffee_beans.png" width={64} height={64} alt="" />
            </div>
            <div className="mt-2 text-[13.5px] font-semibold text-warm-950">House espresso</div>
            <div className="text-[12.5px] text-warm-500">5 lb bag · $72.00</div>
          </div>
          <div className="rounded-[14px] bg-warm-50 p-2.5">
            <div className="relative flex h-[84px] items-center justify-center rounded-[10px] bg-[#EEF2F7]">
              <Image src="/product-art/cup_paper.png" width={64} height={64} alt="" />
              <span className="absolute left-1.5 top-1.5 inline-flex h-[18px] items-center rounded-full bg-white px-1.5 text-[10.5px] font-semibold text-warm-700">Your logo</span>
            </div>
            <div className="mt-2 text-[13.5px] font-semibold text-warm-950">Printed 12 oz cups</div>
            <div className="text-[12.5px] text-warm-500">Approve the proof first</div>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-ok-50 px-3 py-2.5 text-[13px] font-medium text-ok-700">Proof sent · Approve and print</div>
      </div>

      <div className={card}>
        <div className="flex items-center gap-2.5 border-b border-warm-100 pb-3">
          <ProductTile art="milk_carton" tint="#EEF4FB" />
          <div>
            <div className="text-[15px] font-semibold text-warm-950">Bluebird Dairy</div>
            <div className="text-[12.5px] text-warm-500">Not on Fork · replies by email</div>
          </div>
        </div>
        <div className="mt-3.5 flex justify-end">
          <div className="max-w-[82%] rounded-[16px_16px_4px_16px] bg-warm-950 px-3 py-2.5 text-[13.5px] leading-snug text-white">Can we get 6 more cases of oat milk on Thursday?</div>
        </div>
        <div className="mt-2 flex items-end gap-2">
          <ProductTile art="milk_carton" size={26} tint="#EEF4FB" className="rounded-lg" />
          <div className={cn('max-w-[82%] rounded-[16px_16px_16px_4px] bg-warm-100 px-3 py-2.5 text-[13.5px] leading-snug text-warm-950')}>
            Yes, it’ll be on the truck.
            <span className="mt-1 block text-[11.5px] text-warm-500">Replied by email</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-[14px] border border-warm-200 p-3">
          <div>
            <div className="text-[14px] font-semibold text-warm-950">Order #1049</div>
            <div className="text-[12.5px] text-warm-500">Thu, Dec 10 · 6 items</div>
          </div>
          <StatusPill tone="ok">Confirmed</StatusPill>
        </div>
      </div>
    </div>
  )
}
