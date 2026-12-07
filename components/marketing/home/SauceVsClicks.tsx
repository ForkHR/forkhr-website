import { SauceMark } from '@/components/previews/sauceBits'
import { Face, Row, StatusPill } from './homeBits'

/*
 * "Or skip the clicks. Ask Sauce." The seven steps it takes to give a sick barista's shift to
 * someone else, drawn next to the one sentence that does it, the card Sauce makes (the app's own
 * "Change shift" card and its "Save change" button) and the reply from the person who got the
 * shift. This is what "One sentence instead of five screens" used to only say.
 */

const CLICKS = [
  'Open Attendance, then Schedule',
  'Go to tomorrow',
  'Find Maya’s opening shift',
  'Open it and press Edit',
  'Change Assigned to: Luis',
  'Save, then Publish',
  'Text Luis that he’s opening',
]

export const SAUCE_ASKS = [
  'Add Jordan as a barista at Main St',
  'Write up Sam for Saturday',
  'Post the new closing procedure',
  'Order oat milk for Thursday',
  'Who’s working Saturday?',
  'What’s low on stock?',
  'Book my time off Dec 24 – 26',
  'Make a closing checklist',
]

export default function SauceVsClicks() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="rounded-3xl bg-warm-50 p-7">
        <div className="text-[15px] font-semibold text-warm-500">Maya is sick tomorrow. Without Sauce:</div>
        <ol className="mt-4 space-y-1">
          {CLICKS.map((c, i) => (
            <li key={c} className="flex items-center gap-3 py-2 text-[15.5px] text-warm-600">
              <span className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-white text-[12.5px] font-semibold text-warm-700 ring-1 ring-warm-200">{i + 1}</span>
              {c}
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-3xl bg-[#FFF7F2] p-7">
        <div className="text-[15px] font-semibold text-[#B4532A]">With Sauce: one sentence, one tap</div>
        <div className="mt-4 flex justify-end">
          <div className="max-w-[80%] rounded-[20px_20px_6px_20px] bg-warm-950 px-4 py-3 text-[16px] leading-snug text-white">Maya’s sick tomorrow, give the opening to Luis</div>
        </div>
        <div className="mt-3.5 flex items-start gap-2.5">
          <SauceMark size={32} title={null} />
          <div className="min-w-0 flex-1 overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_rgba(27,26,25,0.07),0_20px_40px_-28px_rgba(27,26,25,0.5)]">
            <div className="flex items-center gap-2.5 px-4 pb-2 pt-3.5">
              <span className="text-[16px] font-semibold text-warm-950">Change shift</span>
              <StatusPill>Ready</StatusPill>
            </div>
            <div className="px-4">
              <Row label="Day">Tomorrow, Tue</Row>
              <Row label="Hours">6:30 AM – 2:30 PM</Row>
              <Row label="Who">
                <span className="mr-1.5 font-normal text-warm-400 line-through">Maya Chen</span>
                Luis Romero
              </Row>
            </div>
            <div className="flex justify-end gap-2 border-t border-warm-100 px-4 py-3">
              <span className="inline-flex h-9 items-center rounded-full border border-warm-300 px-3.5 text-[14px] font-medium text-warm-950">Cancel</span>
              <span className="inline-flex h-9 items-center rounded-full bg-warm-950 px-4 text-[14px] font-medium text-white">Save change</span>
            </div>
          </div>
        </div>
        <div className="ml-[42px] mt-3.5 flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5 shadow-[0_0_0_1px_rgba(27,26,25,0.06)]">
          <Face who="luis" size={30} />
          <span className="text-[14px] text-warm-950">
            <b className="font-semibold">Luis Romero</b> <span className="text-warm-500">in Main St crew</span> · Got it, I’ll open tomorrow.
          </span>
        </div>
      </div>
    </div>
  )
}
