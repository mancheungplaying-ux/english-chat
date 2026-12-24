import { h, icon, sheet } from '../ui.js';
import { same } from '../logic.js';
import { scenes } from '../../content/scenes.js';
import { topics } from '../../content/beats.js';
import { nextOf } from '../progress.js';
import { TONES, line, slang, bar, bubble, suggest, composer, hintSwitch } from './parts.js';

// Phản ứng: đọc bối cảnh, tự nhắn một câu, rồi xem ba cách đáp.
export function reactView(app, { settings, saveSettings, notebook, progress, back, onDone }) {
  const log = h('div', { class: 'log' }), status = h('span'), foot = h('form', { class: 'foot' });
  let s;
  const meaning = m => sheet(s.who + ' nhắn', line(notebook, m[0], m[1]), ...slang(m[0], notebook));
  function open(last) {
    s = nextOf(scenes, progress.data.scenes, settings.topics, last, Math.random, progress.data.level); status.textContent = topics[s.topic];
    log.replaceChildren(h('section', { class: 'box scene' }, h('p', {}, s.context), h('p', { class: 'note' }, 'Người nhắn: ' + s.who)), ...s.say.map(m => bubble(false, m[0], () => meaning(m))));
    ask(); log.scrollTop = 0;
  }
  function ask() {
    const box = composer(answer), hints = h('div'), draw = () => { hints.replaceChildren(...(settings.hints ? [suggest(s.sug, box.use)] : [])); log.scrollTop = log.scrollHeight; };
    foot.onsubmit = box.submit;
    foot.replaceChildren(h('div', { class: 'hintbar' }, hintSwitch(settings, () => { saveSettings(); draw(); })), hints, box.el); draw();
  }
  function answer(text) {
    const hit = s.sug.some(g => same(g[0], text)), mine = bubble(true, text, () => sheet('Tin của bạn', h('p', { lang: 'en' }, text), ...slang(text, notebook)));
    progress.done('scenes', s.id); onDone?.();
    log.append(mine, h('section', { class: 'box after' }, h('h2', {}, hit ? 'Cùng ý đó, ba sắc thái' : 'Ba cách đáp để bạn so'), !hit && h('p', { class: 'note' }, 'Khác câu mẫu không có nghĩa là sai.'), ...s.sug.map((g, i) => line({ add: (en, vi) => notebook.add(en, vi, s.context) }, g[0], g[1], TONES[i])), h('p', { class: 'tip' }, s.note)));
    foot.onsubmit = e => { e.preventDefault(); open(s.id); };
    foot.replaceChildren(h('div', { class: 'acts' }, h('button', { class: 'btn alt', type: 'button', onclick: () => { log.replaceChildren(...[...log.children].slice(0, 1 + s.say.length)); ask(); } }, 'Thử lại'), h('button', { class: 'btn', type: 'submit' }, 'Bối cảnh khác')));
    mine.scrollIntoView({ block: 'start' });
  }
  app.replaceChildren(bar(back, 'Phản ứng', status, h('span', { class: 'mark' }, icon('react'))), log, foot);
  open();
  return () => {};
}
