// Hàm thuần, không đụng tới giao diện.
const EXPAND = {
  "i'm": 'i am', im: 'i am', "you're": 'you are', youre: 'you are', "it's": 'it is', its: 'it is', "that's": 'that is', thats: 'that is',
  "i'll": 'i will', "i've": 'i have', "i'd": 'i would', "we're": 'we are', "let's": 'let us', "she's": 'she is', "he's": 'he is',
  "what's": 'what is', whats: 'what is', "there's": 'there is', "can't": 'can not', cant: 'can not', cannot: 'can not', "won't": 'will not',
  "don't": 'do not', dont: 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "haven't": 'have not', "wouldn't": 'would not',
  gonna: 'going to', wanna: 'want to', gotta: 'have to', kinda: 'kind of', lemme: 'let me', prob: 'probably', tho: 'though', cuz: 'because',
  omw: 'on my way', brb: 'be right back', tbh: 'to be honest', ngl: 'not going to lie', idk: 'i do not know', lmk: 'let me know', rn: 'right now',
  np: 'no problem', btw: 'by the way', wbu: 'what about you', hbu: 'how about you', u: 'you', ur: 'your', r: 'are', pls: 'please', plz: 'please',
  thx: 'thanks', ty: 'thank you', yeah: 'yes', yep: 'yes', yup: 'yes', yea: 'yes', yesss: 'yes', nah: 'no', nope: 'no', omg: 'oh my god', ttyl: 'talk to you later',
};
export const words = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean)
  .flatMap(w => (Object.hasOwn(EXPAND, w) ? EXPAND[w] : w.replace(/^'+|'+$/g, '')).split(' ')).filter(Boolean);
export const same = (a, b) => words(a).join(' ') === words(b).join(' ');
export function similarity(a, b) {
  const x = words(a), y = [...words(b)], n = x.length + y.length;
  if (!n) return 0;
  let hit = 0;
  for (const w of x) { const i = y.indexOf(w); if (i >= 0) { hit++; y.splice(i, 1); } }
  return 2 * hit / n;
}
export const isVietnamese = s => /[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/.test(s.normalize('NFC')) ||
  /\b(khong|duoc|troi oi|vay ha|roi|chua an)\b/i.test(s) || /\bminh\b/.test(s);

const RULES = [
  ['bye', /\b(bye|good ?night|talk to you later|see you|going to sleep|going to bed|have to go|be right back)\b/],
  ['sorry', /\b(sorry|apologi[sz]e|my bad|on my way|stuck in traffic)\b/],
  ['thanks', /\b(thanks|thank you|appreciate)\b/],
  ['no', /\bnot (\w+ )?(tired|sleepy|busy|swamped|exhausted)\b/],
  ['tired', /\b(tired|exhausted|sleepy|no sleep|burnt? out|worn out)\b/],
  ['busy', /\b(busy|swamped|deadline|overtime|a lot of work|still working|work to (finish|do))\b/],
  ['maybe', /\bi do not know\b/],
  ['no', /^(no|not (really|yet|much|at all|today|now)|never|i (do|can|have|would|did|am) not|we (do|can) not|unfortunately|solo)\b|\b(can not|i am afraid|maybe later|next time)\b/],
  ['bad', /\bnot (so |very |that )?(good|great|well)\b|\b(bad|terrible|awful|sad|stressed|upset|angry|worst|sucks?)\b/],
  ['yes', /^(yes|sure|ok|okay|of course|definitely|absolutely|sounds good|i am down|i do|always|both)\b|\b(i would love to|why not|me too)\b/],
  ['laugh', /\b(lol|lmao|(ha){2,}h?|hehe+)\b/],
  ['good', /\b(good|great|nice|fine|well|amazing|awesome|cute|sweet|happy|love|lovely|not bad)\b/],
  ['maybe', /\b(maybe|depends|perhaps|not sure|probably|do not know|might)\b/],
  ['greet', /^(hi+|hey+|hello|yo|good (morning|evening|afternoon))\b/],
];
export function intent(text) {
  const n = words(text).join(' ');
  for (const [name, re] of RULES) if (re.test(n)) return name;
  return /\?\s*$/.test(text) ? 'ask' : 'any';
}
export const asksBack = text => /\b(what|how) about you(rs)?\b|\band you$|^you\b.*\?$/.test(words(text).join(' ') + (/\?\s*$/.test(text) && /^\s*you\b/i.test(text) ? '?' : ''));

// "what does omw mean?" -> "omw"
export function askedMeaning(text) {
  const m = text.toLowerCase().replace(/[’‘]/g, "'").match(/what(?:'s| is| does| do)?\s+["“']?(.+?)["”']?\s+mean\b/) || text.toLowerCase().match(/meaning of\s+["“']?([^"”'?]+)/);
  return m ? m[1].trim() : null;
}
export function findPhrases(text, phrases) {
  const s = ' ' + text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ') + ' ';
  return phrases.filter(p => s.includes(' ' + p[0] + ' '));
}
export const typingMs = (text, rnd = Math.random) => Math.round(Math.min(5000, Math.max(900, 500 + text.length * 55)) * (0.85 + rnd() * 0.3));
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// ---- Ôn câu, chuỗi ngày, độ khó ----
export const startOfDay = (t, plus = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + plus); return d.getTime(); };
// Câu cũ chưa có lịch thì coi như đến hạn ngay.
export const isDue = (n, now = Date.now()) => !(n.due > now);
// grade: 0 quên, 1 khó, 2 nhớ, 3 dễ. Trả về phần lịch mới của câu.
export function schedule(n, grade, now = Date.now()) {
  const gap = n.gap || 0; let ease = n.ease || 2.3;
  if (grade === 0) return { gap: 0, ease: Math.max(1.4, ease - 0.2), due: now };
  ease = Math.min(3, Math.max(1.4, ease + [0, -0.1, 0, 0.1][grade]));
  const next = Math.min(180, Math.round([0, Math.max(1, gap * 1.2), gap ? Math.max(gap + 1, gap * ease) : 2, gap ? gap * ease * 1.3 + 1 : 4][grade]));
  return { gap: next, ease, due: startOfDay(now, next) };
}
export const GOALS = { 10: { review: 5, turns: 6, scenes: 2 }, 15: { review: 8, turns: 10, scenes: 2 }, 20: { review: 12, turns: 14, scenes: 3 } };
const units = d => d ? (d.review || 0) + (d.turns || 0) + (d.scenes || 0) : 0;
// Một ngày được tính khi có ít nhất 3 việc nhỏ. Hôm nay chưa học thì chuỗi tới hôm qua vẫn còn.
export const studied = d => units(d) >= 3;
export function streak(days, now = Date.now()) {
  let n = 0, i = studied(days[dayKey(new Date(now))]) ? 0 : -1;
  while (studied(days[dayKey(new Date(startOfDay(now, i)))])) { n++; i--; }
  return n;
}
// Mức 1–3, nhích từng chút: tự viết khi tắt gợi ý thì lên, dùng nguyên câu mẫu hoặc viết tiếng Việt thì xuống.
export function nudgeLevel(level, { text, sug = [], hints }) {
  const copied = sug.some(g => same(g[0], text)), n = words(text).length;
  const by = isVietnamese(text) ? -0.06 : hints ? (copied ? -0.02 : n >= 4 ? 0.02 : 0) : copied || n >= 4 ? 0.06 : n <= 1 ? -0.03 : 0.01;
  return Math.min(3, Math.max(1, level + by));
}
