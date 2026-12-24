import { h, icon, gem, listen, sheet } from '../ui.js';
import { findPhrases, dayKey, same } from '../logic.js';
import { phrases, audience } from '../../content/phrases.js';
import { openSession } from '../session.js';

const TONES = ['Thân mật', 'Bình thường', 'Lịch sự'];
const hm = t => new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const dayName = t => { const k = dayKey(new Date(t)), y = new Date(); y.setDate(y.getDate() - 1); return k === dayKey() ? 'Hôm nay' : k === dayKey(y) ? 'Hôm qua' : new Date(t).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }); };

export async function chatView(app, { persona, engine, settings, saveSettings, notebook, back }) {
  const log = h('div', { class: 'log', role: 'log', 'aria-label': 'Tin nhắn với ' + persona.name });
  const status = h('span'), sugBox = h('div'), more = h('button', { class: 'link', type: 'button' });
  const sw = h('button', { class: 'switch', role: 'switch', type: 'button', onclick: () => { settings.hints = !settings.hints; peek = 0; saveSettings(); foot(); } }, 'Gợi ý câu trả lời');
  const input = h('textarea', { id: 'msg', rows: 1, placeholder: 'Nhắn bằng tiếng Anh...', 'aria-label': 'Tin nhắn', autocapitalize: 'sentences', enterkeyhint: 'send', lang: 'en' });
  const btn = h('button', { class: 'ic send', type: 'submit', 'aria-label': 'Gửi', disabled: true }, icon('send'));
  let ses, peek = 0, sigFoot = '', drawn = 0;

  const saveBtn = (en, vi) => h('button', { class: 'ic', 'aria-label': 'Lưu vào sổ câu: ' + en, onclick: () => notebook.add(en, vi) }, icon('save'));
  const line = (en, vi, tag) => h('div', { class: 'item' }, h('div', {}, tag && h('span', { class: 'tag' }, tag), h('b', { lang: 'en' }, en), h('span', {}, vi)), listen(en), saveBtn(en, vi));
  const slang = text => findPhrases(text, phrases).map(p => h('div', { class: 'item' }, h('div', {}, h('b', { lang: 'en' }, p[0], ' = ', p[1]), h('span', {}, p[2]), h('span', { class: 'tag' }, 'Dùng với: ' + audience[p[3]]), p[4] && h('span', { class: 'tag' }, p[4])), listen(p[0]), saveBtn(p[0], p[2])));

  const explain = m => {
    if (m.from === 'bot') return sheet(persona.name + ' nhắn', line(m.en, m.vi), ...slang(m.en));
    const hit = m.sug?.find(g => same(g[0], m.en));
    sheet('Tin của bạn', h('p', { lang: 'en' }, m.en),
      m.sug && h('p', { class: 'note' }, hit ? 'Bạn đã dùng một câu mẫu. Cùng ý đó ở các sắc thái khác:' : 'Vài cách khác để trả lời, để bạn so. Khác câu mẫu không có nghĩa là sai.'),
      ...(m.sug || []).map((g, i) => line(g[0], g[1], TONES[i])), ...slang(m.en));
  };
  function use(text) { input.value = text; grow(); if (matchMedia('(pointer:fine)').matches) input.focus(); }
  function grow() { input.style.height = '44px'; input.style.height = Math.min(120, Math.max(44, input.scrollHeight + 2)) + 'px'; btn.disabled = !input.value.trim(); }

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
    if (ses.typing()) out.push(h('div', { class: 'row first last' }, h('div', { class: 'bub dots', role: 'img', 'aria-label': persona.name + ' đang gõ' }, h('i'), h('i'), h('i'))));
    log.replaceChildren(...out);
    if (near || mineNew) log.scrollTop = log.scrollHeight;
  }
  function foot() {
    const ready = ses.ready(), t = ses.turn(), sig = [settings.hints, ready, peek, ses.data.state.beat, ses.data.state.turn].join();
    if (sig === sigFoot) return; sigFoot = sig;
    sw.setAttribute('aria-checked', String(!!settings.hints));
    sugBox.className = ''; sugBox.replaceChildren(); more.hidden = true;
    if (ready && t) {
      if (settings.hints) { sugBox.className = 'sugs'; sugBox.append(...t.sug.map((g, i) => h('div', { class: 'sug' }, h('button', { class: 'use', type: 'button', onclick: () => use(g[0]) }, h('span', { lang: 'en' }, g[0]), h('small', {}, TONES[i] + ': ' + g[1])), listen(g[0])))); }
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
  input.oninput = () => { ses.keyed(); grow(); };
  input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } };
  const submit = e => { e?.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; grow(); peek = 0; ses.send(v); };

  ses = await openSession({ persona, engine, settings, onchange: () => ses && draw() });
  app.replaceChildren(
    h('header', { class: 'bar' }, h('button', { class: 'ic', 'aria-label': 'Quay lại', onclick: back }, icon('back')), gem(persona.colors, true), h('div', { class: 'who' }, h('b', {}, persona.name), status)),
    log, h('form', { class: 'foot', onsubmit: submit }, h('div', { class: 'hintbar' }, sw, more), sugBox, h('div', { class: 'comp' }, input, btn)));
  draw();
  return () => ses.close();
}
