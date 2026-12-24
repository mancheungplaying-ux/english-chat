// Bộ máy trò chuyện khi không dùng AI. Nhận trạng thái + tin của bạn, trả trạng thái mới + các tin bot sẽ nhắn.
import { intent, similarity, asksBack, askedMeaning, isVietnamese } from './logic.js';

const ACK = {
  yes: [[['ooh nice', 'ồ hay']], [['ok ok', 'ok ok']]], no: [[['ahh ok', 'à ok']], [['fair enough', 'cũng phải']]],
  good: [[['love that', 'thích ghê']], [['aw nice', 'aw hay đó']]], bad: [[['oh no', 'ôi không'], ["I'm sorry", 'thương ghê']]],
  tired: [[['ugh I feel you', 'haizz mình hiểu mà']]], busy: [[['oof', 'ôi'], ['hang in there', 'ráng lên nhé']]],
  thanks: [[['anytime!', 'có gì đâu!']]], sorry: [[['no worries!', 'không sao đâu!']]],
  laugh: [[['hahaha', 'hahaha']], [['lol right?', 'haha đúng không?']]], maybe: [[['hmm fair', 'hừm cũng đúng']]],
  greet: [[['hiii', 'chàoo']]], ask: [[['hmm good question', 'hừm câu hay đó'], ['not sure tbh', 'mình cũng không chắc']]],
  any: [[['ahh I see', 'à hiểu rồi']], [['oh really?', 'ồ thật hả?']], [['mm makes sense', 'ừm hợp lý']], [['haha ok', 'haha ok']]],
};
const ME = [[['me? same tbh', 'mình hả? cũng vậy thôi']], [['haha still figuring that out', 'haha mình còn đang tìm hiểu']]];
const VN = [['haha wait', 'haha khoan'], ['try it in english', 'thử nói tiếng Anh xem'], ["even one word is fine", 'một từ cũng được']];
const BYE = [[['ok ttyl!', 'ok nói chuyện sau nha!']], [['okok go rest', 'okok nghỉ đi'], ['ttyl', 'nói sau nha']]];
const BACK = [[['hey you', 'ê bạn'], ["you're back", 'quay lại rồi hả']], [['heyy', 'êii']]];

export function createEngine({ beats, phrases, rnd = Math.random }) {
  const pick = a => a[Math.floor(rnd() * a.length)];
  const find = id => beats.find(b => b.id === id);
  const turnOf = s => find(s.beat)?.turns[s.turn];

  function nextBeat(s, topics) {
    let pool = beats.filter(b => !topics?.length || topics.includes(b.topic));
    if (!pool.length) pool = beats;
    const avoid = s.recent.slice(-Math.min(15, pool.length - 1 || 1));
    const fresh = pool.filter(b => !avoid.includes(b.id));
    if (fresh.length) pool = fresh;
    const from = find(s.beat);
    const near = from ? pool.filter(b => from.next.includes(b.topic)) : [];
    return pick(near.length ? near : pool);
  }
  function enter(s, beat, bridge) {
    const from = find(s.beat)?.topic;
    const hook = bridge ? beat.hook[from] || beat.hook.any : [];
    return [{ ...s, beat: beat.id, turn: 0, vn: 0, bye: false, recent: [...s.recent, beat.id].slice(-30) }, [...hook, ...beat.turns[0].say]];
  }
  const start = (topics, first) => {
    const f = find(first);
    return enter({ recent: [] }, f && (!topics?.length || topics.includes(f.topic)) ? f : nextBeat({ recent: [] }, topics), false);
  };

  function reactTo(turn, text) {
    let best = null, score = 0.6;
    for (const g of turn.sug) { const v = similarity(text, g[0]); if (v >= score) { best = g; score = v; } }
    const i = best ? best[2] : intent(text);
    return turn.on[i] || (i === 'any' ? turn.on.any : ACK[i] ? pick(ACK[i]) : turn.on.any);
  }
  // unsent: các tin bot chưa kịp gửi khi bạn chen ngang; câu hỏi đó vẫn cần được hỏi.
  function reply(s, texts, { topics, unsent = [] } = {}) {
    const text = texts.join(' ').trim(), last = texts[texts.length - 1], turn = turnOf(s);
    if (!turn) { const [n, say] = start(topics); return { state: n, say }; }

    const q = askedMeaning(last);
    if (q) {
      const p = phrases.find(p => p[0] === q);
      const say = p ? [[`oh "${p[0]}"`, `à "${p[0]}"`], [`it's like "${p[1]}"`, p[2]]] : [['hmm', 'hừm'], ["I'm not sure how to explain that one", 'mình chưa biết giải thích từ đó sao'], ['try tapping my message', 'thử chạm vào tin của mình xem']];
      return { state: s, say: [...say, ...unsent] };
    }
    if (isVietnamese(last) && !s.vn) return { state: { ...s, vn: 1 }, say: [...VN, ...unsent] };
    if (intent(text) === 'bye' && !s.bye) return { state: { ...s, bye: true, vn: 0 }, say: pick(BYE) };
    if (s.bye) { const [n, say] = enter({ ...s }, nextBeat(s, topics), false); return { state: n, say: [...pick(BACK), ...say] }; }
    if (unsent.length) return { state: { ...s, vn: 0 }, say: [...pick(ACK[intent(text)] || ACK.any), ...unsent] };

    const react = [...reactTo(turn, text), ...(asksBack(last) ? turn.me || pick(ME) : [])];
    if (s.turn + 1 < find(s.beat).turns.length) {
      const n = { ...s, turn: s.turn + 1, vn: 0 };
      return { state: n, say: [...react, ...turnOf(n).say] };
    }
    const [n, say] = enter(s, nextBeat(s, topics), true);
    return { state: n, say: [...react, ...say] };
  }
  return { start, reply, turnOf };
}
