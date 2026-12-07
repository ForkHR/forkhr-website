import { Coffee, Heart, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Face, ProductTile, type Art, type Person } from './homeBits'

/*
 * The team talking: the feed (a shout-out with its badge, an update people confirm, a work
 * anniversary, a course badge earned) beside the one Messages list (the crew's channel, a DM with
 * the coworker's "On shift until" line, two vendors, the managers' group). The feed has no points or
 * leaderboards (the app has none): the "game" is badges and shout-outs.
 */

type Chat = { name: string; line: string; time: string; unread?: boolean; tag?: string; who?: Person; art?: Art; tint?: string }

const CHATS: Chat[] = [
  { name: 'Main St crew', line: 'Luis: Got it, I’ll open tomorrow.', time: '12:31', unread: true, who: 'luis' },
  { name: 'Maya Chen', line: 'On shift until 2:30 PM', time: '11:02', who: 'maya' },
  { name: 'Bluebird Dairy', tag: 'Vendor', line: 'Yes, it’ll be on the truck. (by email)', time: '8:19', unread: true, art: 'milk_carton', tint: '#EEF4FB' },
  { name: 'Northside Roasters', tag: 'Vendor', line: 'The proof for your cups is ready', time: 'Mon', unread: true, art: 'coffee_beans', tint: '#F5EFE8' },
  { name: 'Managers', line: 'Ana: Holiday hours are posted', time: 'Sun', who: 'ana' },
]

const card = 'rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(27,26,25,0.07)]'

export default function FeedAndChat() {
  return (
    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="flex flex-col gap-3.5">
        <div className={cn(card, 'p-[18px] shadow-[0_0_0_1px_rgba(27,26,25,0.07),0_24px_48px_-36px_rgba(27,26,25,0.5)]')}>
          <div className="flex items-center gap-2.5">
            <Face who="ana" size={36} />
            <div className="min-w-0 flex-1">
              <div className="text-[14.5px] text-warm-950">
                <b className="font-semibold">Ana Ruiz</b> recognized <b className="font-semibold">Luis Romero</b>
              </div>
              <div className="text-[12.5px] text-warm-500">Main St · 2h</div>
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-4 rounded-2xl bg-gradient-to-br from-forest-50 to-[#FEF3E8] p-4">
            <span className="inline-flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-white ring-[3px] ring-forest-200">
              <Star className="h-7 w-7 text-forest-700" strokeWidth={1.8} />
            </span>
            <div>
              <div className="text-[17px] font-semibold text-warm-950">Team player</div>
              <div className="mt-0.5 text-[14px] leading-snug text-warm-700">Took Maya’s opening at 6 AM and ran the rush solo.</div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3.5 text-[13.5px] text-warm-600">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-warm-100 px-2.5">
              <Heart className="h-3.5 w-3.5 fill-bad-500 text-bad-500" />
              14
            </span>
            <span>5 comments</span>
            <span className="ml-auto flex -space-x-1.5">
              <Face who="maya" size={24} ring />
              <Face who="priya" size={24} ring />
              <Face who="jordan" size={24} ring />
            </span>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className={cn(card, 'p-[18px]')}>
            <div className="text-[12.5px] text-warm-500">Update · Ana Ruiz</div>
            <div className="mt-1.5 text-[16px] font-semibold text-warm-950">New closing procedure</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-warm-100">
              <div className="h-full w-[86%] bg-warm-950" />
            </div>
            <div className="mt-2 flex justify-between text-[13px] text-warm-600">
              <span>12 of 14 confirmed</span>
              <span className="text-warn-700">2 to go</span>
            </div>
          </div>
          <div className={cn(card, 'p-[18px]')}>
            <div className="flex items-center gap-2.5">
              <Face who="maya" size={36} />
              <span className="text-[12.5px] text-warm-500">Work anniversary</span>
            </div>
            <div className="mt-2 text-[16px] font-semibold text-warm-950">2 years with Maya</div>
            <div className="mt-1 text-[13px] text-warm-600">9 people said congrats</div>
          </div>
        </div>

        <div className={cn(card, 'flex items-center gap-3 px-[18px] py-3.5')}>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warn-100">
            <Coffee className="h-5 w-5 text-warn-700" />
          </span>
          <span className="flex-1 text-[14.5px] text-warm-950">
            <b className="font-semibold">Jordan Lee</b> earned <b className="font-semibold">Latte art</b> finishing Barista basics
          </span>
          <span className="text-[12.5px] text-warm-500">Yesterday</span>
        </div>
      </div>

      <div className={cn(card, 'p-2.5 shadow-[0_0_0_1px_rgba(27,26,25,0.07),0_24px_48px_-36px_rgba(27,26,25,0.5)]')}>
        <div className="flex items-center justify-between px-2.5 pb-3 pt-2">
          <span className="text-[18px] font-semibold text-warm-950">Messages</span>
          <span className="inline-flex h-7 items-center rounded-full bg-warm-100 px-2.5 text-[12.5px] text-warm-700">Unread 3</span>
        </div>
        {CHATS.map((ch, i) => (
          <div key={ch.name} className={cn('flex items-center gap-3 rounded-[14px] p-2.5', i === 0 && 'bg-warm-100/70')}>
            {ch.who ? <Face who={ch.who} size={42} /> : <ProductTile art={ch.art!} size={42} tint={ch.tint} className="rounded-xl" />}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[14.5px] font-semibold text-warm-950">{ch.name}</span>
                {ch.tag && <span className="inline-flex h-[18px] items-center rounded-full bg-warm-100 px-1.5 text-[11px] font-semibold text-warm-600">{ch.tag}</span>}
                <span className="ml-auto shrink-0 text-[12px] text-warm-400">{ch.time}</span>
              </div>
              <div className="mt-0.5 truncate text-[13px] text-warm-500">{ch.line}</div>
            </div>
            {ch.unread && <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-forest-600" />}
          </div>
        ))}
        <p className="mx-2.5 mb-1.5 mt-1.5 border-t border-warm-100 pt-3 text-[13px] leading-snug text-warm-500">
          “@on shift” reaches whoever is working right now. People off shift can keep their phone quiet.
        </p>
      </div>
    </div>
  )
}
