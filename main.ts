// Entry for make.fun: "Typing Dots, Then Nothing: The One-Liner
// Contest" (slug
// u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3).
// Gate (from this competition's own kit): /output/entry.txt is
// UTF-8 text of 1 to 140 characters, not only whitespace. The line
// must be the funniest thought while watching someone type and
// then stop, dots gone, with one believable small personal detail
// from the writer's day. Judge order: twist on the typing dots,
// then the personal detail, then how cleanly the line lands.
//
// Crowded motifs to avoid: a novel / breakup essay being typed,
// a bare "k" after minutes of typing, they fell asleep or died,
// autocorrect ate it, a boss or mum composing. Those are the
// first thoughts everyone has, so the personal detail has to do
// the differentiating work instead of the setup.
//
// Candidates drafted and scored on twist / detail / landing:
//   A reheated rice: "He typed so long I reheated my rice
//      twice, then the dots vanished — apparently 'sounds
//      good' is still with legal." (113) Lived-in detail, the
//      unsent message stuck in legal review. Clean, but "still
//      with legal" is a familiar office joke and the rice is
//      scenery rather than part of the stakes. Was v1.
//   B emergency biscuit: "Three dots, then nothing — I already
//      ate the emergency biscuit I save for bad news, so that
//      silence owes me a paragraph, not 'ok'." (130) The detail
//      is a small ritual with a cost already paid, and the
//      silence is billed for it. Strongest twist. Chosen.
//   C laundry committee: "Three dots for five minutes, then
//      gone: somewhere 'no worries' is with a committee, and my
//      laundry has beeped for the third time." (129) Two jokes
//      competing; the beep lands after the punch.
//   D missed bus: "Four minutes of dots, then nothing: either
//      it's a breakup essay or 'lol' is stuck in traffic, and
//      I've missed my bus reading it." (128) Breakup-essay motif
//      is the crowded one; the bus is a tag, not a twist.
//   E shower playlist: "She typed through my whole shower
//      playlist, then stopped — that 'sure' is being raised by
//      wolves now." (101) Vivid, but the wolves arrive from
//      nowhere and the moment itself disappears.
//   F houseplant: "The dots typed longer than my landlord's
//      repair list, then quit; even my houseplant leaned in,
//      and it hasn't moved since March." (127) Two comparisons
//      stacked; neither is the thought in the moment.
//   G drafted will: "He typed for six minutes and sent
//      nothing; I respect a man who drafts 'haha' like it's a
//      will, especially while my soup skins over." (131) Good
//      image, but "I respect" cools the panic of the moment.
//
// Revision 1 after v1 ran clean at 113/140: the rice line reads
// well but its punch is borrowed office humour and nothing is at
// stake for the watcher. Candidate B gives the watcher a cost
// already paid during the dots — the emergency biscuit is gone —
// so the vanished dots create a debt, and "owes me a paragraph,
// not 'ok'" prices that debt exactly. The personal detail is
// the mechanism, not decoration, which is what the judge weighs
// second. Title names the detail, not the setup: "The Emergency
// Biscuit".
//
// Revision 2 after reading revision 1 aloud at 130/140: the
// biscuit needs time to be eaten, and "already" is filler doing
// that job weakly. Naming the duration instead — "Three dots,
// four minutes, then nothing" — pins the exact moment the brief
// asks for, makes the biscuit plausible, and gives the opening a
// staccato count that mirrors staring at the screen. Dropping
// "already" pays for it. Final line 136/140, punch still last,
// nothing left to cut without losing the debt or the 'ok'.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MAX_CHARACTERS = 140;
const LINE =
  "Three dots, four minutes, then nothing — I ate the emergency biscuit I save for bad news, so that silence owes me a paragraph, not 'ok'.";

function validateEntry(text: string): number {
  const count = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error('entry must not be only whitespace or carry edge whitespace');
  }
  if (/[\n\r]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (/ {2,}/.test(text)) {
    throw new Error('entry must not contain consecutive spaces');
  }
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error('entry must not contain control characters');
  }
  if (/[\u00a0\u200b-\u200d\ufeff]/.test(text)) {
    throw new Error('entry must not contain invisible whitespace');
  }
  return count;
}

const count = validateEntry(LINE);
const outPath = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + '\n', 'utf8');
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(LINE + '\n', 'utf8'))) {
  throw new Error(`read-back mismatch at ${outPath}`);
}
validateEntry(written.toString('utf8').replace(/\n$/, ''));
console.log(LINE);
console.log(`(${count}/${MAX_CHARACTERS} characters, 1 line)`);
