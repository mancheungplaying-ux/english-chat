// Nhịp nhắn tin: đợi bạn ngừng nhắn, "đã xem", "đang gõ...", gửi từng tin. Lưu lại để mở app lần sau nói tiếp.
import { get, set } from './store.js';
import { typingMs } from './logic.js';
import { topicsFor } from '../content/personas.js';
const MAX = 1000;
export async function openSession({ persona, engine, settings, onchange, onturn }) {
  const key = 'chat:' + persona.id;
  const d = await get(key) || (persona.was && await get('chat:' + persona.was)) || { state: null, msgs: [], queue: [], waiting: [], n: 0 };
  let timer, typing = false, lastKey = 0, chain = Promise.resolve();
  const save = () => { chain = chain.then(() => set(key, structuredClone(d))).catch(() => {}); return chain; };
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, settings.fast ? Math.min(ms, 250) : ms); };
  const add = m => { d.msgs.push({ id: ++d.n, at: Date.now(), ...m }); if (d.msgs.length > MAX) d.msgs.splice(0, d.msgs.length - MAX); };
  const show = v => { typing = v; onchange(); };

  function deliver() {
    if (!d.queue.length) { show(false); return; }
    const [en, vi] = d.queue[0], ms = typingMs(en);
    const post = () => {
      d.queue.shift(); add({ from: 'bot', en, vi, beat: d.state.beat, turn: d.state.turn }); save();
      show(false); if (d.queue.length) later(deliver, 350 + Math.random() * 600);
    };
    show(true);
    // Thỉnh thoảng ngừng rồi gõ tiếp, như người đang nghĩ.
    if (!settings.fast && en.length > 25 && Math.random() < 0.2) later(() => { show(false); later(() => { show(true); later(post, ms * 0.6); }, 900); }, ms * 0.5);
    else later(post, ms);
  }
  function answer() {
    if (Date.now() - lastKey < 1500) return later(answer, 800); // bạn còn đang gõ thêm
    for (const m of d.msgs) if (m.from === 'me') m.seen = true;
    const r = engine.reply(d.state, d.waiting, { topics: topicsFor(persona, settings.topics), unsent: d.queue });
    d.state = r.state; d.queue = r.say; d.waiting = []; save(); onchange();
    later(deliver, 500 + Math.random() * 900);
  }
  function send(text) {
    const ex = d.queue.length ? null : engine.turnOf(d.state)?.sug;
    add({ from: 'me', en: text, sug: ex }); if (ex) onturn?.({ text, sug: ex, hints: settings.hints }); d.waiting.push(text); typing = false; save(); onchange();
    later(answer, 2000);
  }
  if (!d.state) { [d.state, d.queue] = engine.start(topicsFor(persona, settings.topics), persona.first); save(); }
  if (d.waiting.length) later(answer, 1200); else if (d.queue.length) later(deliver, 700);
  return {
    data: d, send, typing: () => typing, keyed: () => { lastKey = Date.now(); },
    ready: () => !d.queue.length && !d.waiting.length && !typing,
    turn: () => engine.turnOf(d.state), close: () => { clearTimeout(timer); return chain; },
  };
}
