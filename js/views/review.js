import { h, icon, listen } from '../ui.js';
import { isDue, schedule } from '../logic.js';
import { bar } from './parts.js';

const GRADES = ['Quên', 'Khó', 'Nhớ', 'Dễ'];
const when = d => d.gap ? d.gap + ' ngày' : 'lát nữa';
// Ôn: thấy nghĩa Việt, tự nhớ câu tiếng Anh, rồi tự chọn mức nhớ.
export function reviewView(app, { notes, update, onDone, back }) {
  const status = h('span'), page = h('main', { class: 'page review' }), queue = notes().filter(n => isDue(n)).sort((a, b) => (a.due || 0) - (b.due || 0)).slice(0, 30).map(n => n.id), counted = new Set(), total = queue.length;
  const show = () => {
    const n = notes().find(x => x.id === queue[0]);
    if (!n && queue.length) { queue.shift(); return show(); }
    if (!n) { status.textContent = 'Xong'; page.replaceChildren(h('section', { class: 'box' }, h('h2', {}, total ? 'Ôn xong rồi' : 'Chưa có câu đến hạn'), h('p', {}, total ? `Bạn vừa ôn ${counted.size} câu. App sẽ nhắc lại đúng lúc sắp quên.` : 'Lưu câu hay khi nhắn tin, hôm sau quay lại đây để ôn.'), h('button', { class: 'btn', onclick: back }, 'Quay lại'))); return; }
    status.textContent = `Còn ${queue.length} câu`;
    const mine = h('input', { class: 'field', id: 'try', lang: 'en', placeholder: 'Gõ thử, hoặc nhớ trong đầu', 'aria-label': 'Câu tiếng Anh bạn nhớ', autocomplete: 'off', autocapitalize: 'sentences' });
    const open = e => { e?.preventDefault(); const typed = mine.value.trim();
      card.replaceWith(h('section', { class: 'box' }, h('p', { class: 'note' }, n.vi), h('div', { class: 'item big' }, h('div', {}, h('b', { lang: 'en' }, n.en), typed && h('span', {}, 'Bạn viết: ', h('span', { lang: 'en', class: 'inl' }, typed))), listen(n.en)),
        h('p', {}, 'Bạn nhớ câu này tới đâu?'), h('div', { class: 'grades' }, GRADES.map((g, i) => h('button', { class: 'btn alt', onclick: () => grade(n, i) }, g, h('small', {}, when(schedule(n, i))))))));
    };
    const card = h('form', { class: 'box', onsubmit: open }, h('p', { class: 'note' }, 'Câu này tiếng Anh nói sao?'), h('h2', { class: 'ask' }, n.vi || `Bắt đầu bằng "${n.en.split(' ')[0]}"`), n.ctx && h('p', { class: 'note' }, n.ctx), mine, h('button', { class: 'btn', type: 'submit' }, 'Hiện câu'));
    page.replaceChildren(card); page.scrollTop = 0;
  };
  function grade(n, i) {
    update(n.id, schedule(n, i)); queue.shift(); if (!i) queue.push(n.id);
    if (!counted.has(n.id)) { counted.add(n.id); onDone(); } show();
  }
  app.replaceChildren(bar(back, 'Ôn câu', status, h('span', { class: 'mark' }, icon('book'))), page, h('div')); show();
  return () => {};
}
