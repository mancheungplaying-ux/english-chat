import { h, avatar, sheet } from '../ui.js';
import { dayKey, same } from '../logic.js';
import { TONES, line, slang, bar, dots, suggest, composer, hintSwitch } from './parts.js';
import { openSession } from '../session.js';

const hm = t => new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const dayName = t => { const k = dayKey(new Date(t)), y = new Date(); y.setDate(y.getDate() - 1); return k === dayKey() ? 'Hôm nay' : k === dayKey(y) ? 'Hôm qua' : new Date(t).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }); };

export async function chatView(app, { persona, engine, settings, saveSettings, notebook, back, onturn }) {
  const log = h('div', { class: 'log', role: 'log', 'aria-label': 'Tin nhắn với ' + persona.name });
  const status = h('span'), sugBox = h('div'), more = h('button', { class: 'link', type: 'button' });
  const sw = hintSwitch(settings, () => { peek = 0; saveSettings(); foot(); });
  const box = composer(v => { peek = 0; ses.send(v); }, () => ses.keyed());
  let ses, peek = 0, sigFoot = '', drawn = 0;

  const explain = m => {
    if (m.from === 'bot') return sheet(persona.name + ' nhắn', line({ add: (en, vi) => notebook.add(en, vi, persona.name + ' từng nhắn câu này') }, m.en, m.vi), ...slang(m.en, notebook));
    const ms = ses.data.msgs, q = ms.slice(0, ms.indexOf(m)).findLast(x => x.from === 'bot'), nb = { add: (en, vi) => notebook.add(en, vi, q && `Đáp lại ${persona.name}: "${q.en}"`) };
    const hit = m.sug?.find(g => same(g[0], m.en));
    sheet('Tin của bạn', h('p', { lang: 'en' }, m.en),
      m.sug && h('p', { class: 'note' }, hit ? 'Bạn đã dùng một câu mẫu. Cùng ý đó ở các sắc thái khác:' : 'Vài cách khác để trả lời, để bạn so. Khác câu mẫu không có nghĩa là sai.'),
      ...(m.sug || []).map((g, i) => line(nb, g[0], g[1], TONES[i])), ...slang(m.en, notebook));
  };
  function messages() {
    const ms = ses.data.msgs, near = log.scrollHeight - log.scrollTop - log.clientHeight < 120 || !drawn;
    const mineNew = ms.at(-1)?.from === 'me' && ms.length !== drawn; drawn = ms.length;
    const lastMe = ms.findLast(m => m.from === 'me');
    const out = []; let prev;
    ms.slice(-200).forEach((m, i, a) => {
      if (!prev || dayKey(new Date(prev.at)) !== dayKey(new Date(m.at))) { out.push(h('div', { class: 'day' }, dayName(m.at))); }
      const next = a[i + 1], last = !next || next.from !== m.from || next.at - m.at > 6e5;
      out.push(h('div', { class: `row ${m.from}${prev?.from !== m.from ? ' first' : ''}${last ? ' last' : ''}` },
        h('button', { class: 'bub', lang: 'en', onclick: () => explain(m) }, m.en),
        last && h('span', { class: 'meta' }, hm(m.at), m === lastMe && m.seen ? ' · Đã xem' : '')));
      prev = m;
    });
    if (ses.typing()) out.push(dots(persona.name));
    log.replaceChildren(...out);
    if (near || mineNew) log.scrollTop = log.scrollHeight;
  }
  function foot() {
    const ready = ses.ready(), t = ses.turn(), sig = [settings.hints, ready, peek, ses.data.state.beat, ses.data.state.turn].join();
    if (sig === sigFoot) return; sigFoot = sig;
    sugBox.className = ''; sugBox.replaceChildren(); more.hidden = true;
    if (ready && t) {
      if (settings.hints) sugBox.append(suggest(t.sug, box.use));
      else if (peek < 2) { more.hidden = false; more.textContent = peek ? 'Thêm chút nữa' : 'Hé một chút'; }
      if (!settings.hints && peek) { const w = t.sug[1][0].split(' '); sugBox.className = 'peek'; sugBox.append('Bắt đầu bằng: ', h('b', { lang: 'en' }, w.slice(0, Math.min(w.length - 1, peek * 2)).join(' ') + ' ...')); }
    }
    log.scrollTop = log.scrollHeight;
  }
  let sigMsg = '';
  function draw() {
    const m = ses.data.msgs, sig = [m.length, m.at(-1)?.id, ses.typing(), m.findLast(x => x.from === 'me')?.seen].join();
    if (sig !== sigMsg) { sigMsg = sig; messages(); }
    status.textContent = ses.typing() ? 'đang gõ...' : persona.role + ' · nhân vật mô phỏng'; foot();
  }
  more.onclick = () => { peek++; foot(); };
  ses = await openSession({ persona, engine, settings, onchange: () => ses && draw(), onturn });
  app.replaceChildren(
    bar(back, persona.name, status, avatar(persona, true)),
    log, h('form', { class: 'foot', onsubmit: box.submit }, h('div', { class: 'hintbar' }, sw, more), sugBox, box.el));
  draw();
  return () => ses.close();
}
