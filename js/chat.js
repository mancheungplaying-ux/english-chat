// Bộ máy trò chuyện khi không dùng AI. Nhận trạng thái + tin của bạn, trả trạng thái mới + các tin bot sẽ nhắn.
import { weighted } from './progress.js';
import { intent, similarity, words, asksBack, askedMeaning, isVietnamese } from './logic.js';

export function createEngine({ beats, phrases, voice, level = () => 0, rnd = Math.random }) {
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
    // Ưu tiên chuyện có câu dẫn riêng từ đoạn vừa xong, rồi tới chuyện khác chủ đề.
    const linked = from ? pool.filter(b => b.hook[from.id]) : [], other = from ? pool.filter(b => b.topic !== from.topic) : [];
    return weighted(linked.length && rnd() < 0.5 ? linked : other.length && rnd() < 0.7 ? other : pool, level(), rnd);
  }
  function enter(s, beat, bridge) {
    const from = find(s.beat);
    const hook = bridge ? beat.hook[from?.id] || beat.hook[from?.topic] || pick(voice.bridge.filter(g => g[0][0] !== s.bridge)) : [];
    return [{ ...s, bridge: hook[0]?.[0] || s.bridge, beat: beat.id, turn: 0, vn: 0, bye: false, recent: [...s.recent, beat.id].slice(-30) }, [...hook, ...beat.turns[0].say]];
  }
  const start = (topics, first) => {
    const f = find(first);
    return enter({ recent: [] }, f && (!topics?.length || topics.includes(f.topic)) ? f : nextBeat({ recent: [] }, topics), false);
  };

  // Câu mẫu gần nhất với tin của bạn, nếu đủ giống.
  function match(turn, text) {
    let best = null, score = 0.6;
    for (const g of turn.sug) { const v = similarity(text, g[0]); if (v > score || (v === score && !best)) { best = g; score = v; } }
    return best;
  }
  // Lượt "viết giúp / đóng vai": bạn tự viết một câu thì đó là bài làm, không phải lời nói với bot.
  const wrote = (turn, text) => turn.sug.every(g => g[2] === 'any') && words(text).length >= 4;
  function reactTo(turn, text) {
    const best = match(turn, text), i = best ? best[2] : intent(text);
    if (!best && wrote(turn, text) && !['tired', 'busy', 'bad', 'maybe'].includes(i)) return turn.on.any;
    return turn.on[i] || (i === 'any' ? turn.on.any : voice.ack[i] ? pick(voice.ack[i]) : turn.on.any);
  }
  const leaving = (turn, text) => intent(text) === 'bye' && !match(turn, text) && !(wrote(turn, text) && !/\b(bye|have to go|talk to you later)\b/.test(words(text).join(' ')));
  // unsent: các tin bot chưa kịp gửi khi bạn chen ngang; câu hỏi đó vẫn cần được hỏi.
  function reply(s, texts, { topics, unsent = [] } = {}) {
    const text = texts.join(' ').trim(), last = texts[texts.length - 1], turn = turnOf(s);
    if (!turn) { const [n, say] = start(topics); return { state: n, say }; }

    const q = askedMeaning(last);
    if (q) {
      const p = phrases.find(p => p[0] === q);
      const say = p ? [[`oh "${p[0]}"`, `à "${p[0]}"`], [`it's like "${p[1]}"`, p[2]]] : voice.huh;
      return { state: s, say: [...say, ...unsent] };
    }
    if (isVietnamese(last) && !s.vn && !match(turn, last)) return { state: { ...s, vn: 1 }, say: [...voice.vn, ...unsent] };
    if (!s.bye && leaving(turn, text)) return { state: { ...s, bye: true, vn: 0 }, say: pick(voice.bye) };
    if (s.bye) { const [n, say] = enter({ ...s }, nextBeat(s, topics), false); return { state: n, say: [...pick(voice.back), ...say] }; }
    if (unsent.length) return { state: { ...s, vn: 0 }, say: [...pick(voice.ack[intent(text)] || voice.ack.any), ...unsent] };

    const react = [...reactTo(turn, text), ...(asksBack(last) ? turn.me || pick(voice.me) : [])];
    if (s.turn + 1 < find(s.beat).turns.length) {
      const n = { ...s, turn: s.turn + 1, vn: 0 };
      return { state: n, say: [...react, ...turnOf(n).say] };
    }
    const [n, say] = enter(s, nextBeat(s, topics), true);
    return { state: n, say: [...react, ...say] };
  }
  return { start, reply, turnOf };
}
