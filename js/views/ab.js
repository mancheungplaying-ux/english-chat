import { h, icon, listen, sheet } from '../ui.js';
import { same } from '../logic.js';
import { canSpeak, speakAll, hush } from '../speech.js';
import { dialogues } from '../../content/dialogues.js';
import { topics } from '../../content/beats.js';
import { line, slang, bar, bubble, dots, suggest, composer, hintSwitch } from './parts.js';

export function abList({ progress, open }) {
  const groups = Object.entries(topics).map(([id, name]) => [name, dialogues.filter(d => d.topic === id)]);
  return groups.map(([name, ds]) => h('section', { class: 'box' }, h('h2', {}, name), ...ds.map(d => h('button', { class: 'pick', onclick: () => open(d.id) },
    h('span', {}, h('b', {}, d.title), h('small', {}, d.context)), progress.data.ab[d.id] && h('span', { class: 'done', role: 'img', 'aria-label': 'Đã xem' }, icon('check'))))));
}
// Xem A & B: đọc từng tin, nghe cả đoạn, rồi vào vai một người.
export function abView(app, { id, settings, saveSettings, notebook, progress, back }) {
  const d = dialogues.find(x => x.id === id); if (!d) { back(); return () => {}; }
  const log = h('div', { class: 'log', role: 'log', 'aria-label': d.title }), foot = h('form', { class: 'foot' }), status = h('span', {}, d.title);
  let n = 0, timer, alive = true;
  const name = who => d.roles[who === 'A' ? 0 : 1];
  const meaning = l => sheet(name(l[0]) + ' nhắn', line(notebook, l[1], l[2]), ...slang(l[1], notebook));
  const head = extra => h('section', { class: 'box scene' }, h('p', {}, d.context), h('p', { class: 'note' }, extra));
  const down = () => { log.scrollTop = log.scrollHeight; };
  const acts = (...b) => { foot.replaceChildren(h('div', { class: 'acts' }, b)); down(); };
  const btn = (label, fn, alt) => h('button', { class: 'btn' + (alt ? ' alt' : ''), type: 'button', onclick: fn }, label);
  const said = (l, me) => bubble(me, l[1], () => meaning(l), h('span', { class: 'meta' }, name(l[0])));

  function read() {
    n = 0; clearTimeout(timer); hush(); status.textContent = d.title;
    log.replaceChildren(head('Chạm vào một tin để xem nghĩa.')); more(); }
  function more() {
    const l = d.lines[n++]; log.append(said(l, l[0] === 'B')); down();
    if (n < d.lines.length) return acts(btn('Hiện hết', () => { while (n < d.lines.length) { const x = d.lines[n++]; log.append(said(x, x[0] === 'B')); } end(); }, true), btn('Tin tiếp theo', more));
    end();
  }
  function end() {
    progress.done('ab', d.id);
    foot.replaceChildren(canSpeak ? h('button', { class: 'link wide', type: 'button', onclick: () => speakAll(d.lines.map(l => [l[1], l[0]])) }, icon('ear'), 'Nghe cả đoạn') : '',
      h('div', { class: 'acts' }, btn('Vào vai ' + d.roles[0], () => play('A'), true), btn('Vào vai ' + d.roles[1], () => play('B'), true))); down();
  }
  function play(me) {
    n = 0; hush(); status.textContent = 'Bạn là: ' + name(me); log.replaceChildren(head('Tự nhắn phần của bạn. Khác câu mẫu cũng không sao.')); step(me);
  }
  function step(me) {
    if (n >= d.lines.length) { status.textContent = d.title; return acts(btn('Xem lại đoạn', read, true), btn('Đổi vai', () => play(me === 'A' ? 'B' : 'A'))); }
    const l = d.lines[n];
    if (l[0] !== me) {
      foot.replaceChildren(h('p', { class: 'note wait' }, name(l[0]) + ' đang nhắn...')); const t = dots(name(l[0])); log.append(t); down();
      timer = setTimeout(() => { if (!alive) return; t.remove(); n++; log.append(said(l, false)); down(); step(me); }, settings.fast ? 200 : Math.min(2200, 600 + l[1].length * 25)); return;
    }
    const box = composer(text => {
      n++; log.append(bubble(true, text, () => sheet('Tin của bạn', h('p', { lang: 'en' }, text), h('p', { class: 'note' }, 'Câu mẫu:'), line(notebook, l[1], l[2]), ...slang(text, notebook)),
        !same(text, l[1]) && h('span', { class: 'meta sample' }, 'Mẫu: ', h('span', { lang: 'en' }, l[1])))); down(); step(me);
    });
    const hints = h('div'), draw = () => { hints.replaceChildren(...(settings.hints ? [suggest([[l[1], l[2]]], box.use)] : [])); down(); };
    foot.onsubmit = box.submit;
    foot.replaceChildren(h('div', { class: 'hintbar' }, hintSwitch(settings, () => { saveSettings(); draw(); })), h('p', { class: 'cue' }, 'Ý cần nhắn: ' + l[2]), hints, box.el); draw();
  }
  foot.onsubmit = e => e.preventDefault();
  app.replaceChildren(bar(back, 'Xem A & B', status, h('span', { class: 'mark' }, icon('chat'))), log, foot); read();
  return () => { alive = false; clearTimeout(timer); hush(); };
}
