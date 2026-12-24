// Phần dùng chung giữa chat, Phản ứng và Xem A & B.
import { h, icon, listen } from '../ui.js';
import { findPhrases } from '../logic.js';
import { phrases, audience } from '../../content/phrases.js';
export const TONES = ['Thân mật', 'Bình thường', 'Lịch sự'];
export const saveBtn = (notebook, en, vi) => h('button', { class: 'ic', type: 'button', 'aria-label': 'Lưu vào sổ câu: ' + en, onclick: () => notebook.add(en, vi) }, icon('save'));
export const line = (notebook, en, vi, tag) => h('div', { class: 'item' }, h('div', {}, tag && h('span', { class: 'tag' }, tag), h('b', { lang: 'en' }, en), h('span', {}, vi)), listen(en), saveBtn(notebook, en, vi));
export const phraseItem = (p, notebook) => h('div', { class: 'item' }, h('div', {}, h('b', { lang: 'en' }, p[0], ' = ', p[1]), h('span', {}, p[2]), h('span', { class: 'tag' }, 'Dùng với: ' + audience[p[3]]), p[4] && h('span', { class: 'tag' }, p[4])), listen(p[0]), notebook && saveBtn(notebook, p[0], p[2]));
export const slang = (text, notebook) => findPhrases(text, phrases).map(p => phraseItem(p, notebook));
export const bar = (back, title, sub, pic) => h('header', { class: 'bar' }, h('button', { class: 'ic', 'aria-label': 'Quay lại', onclick: back }, icon('back')), pic, h('div', { class: 'who' }, h('b', {}, title), sub));
export const bubble = (me, en, onclick, meta) => h('div', { class: `row first last${me ? ' me' : ''}` }, h('button', { class: 'bub', type: 'button', lang: 'en', onclick }, en), meta);
export const dots = name => h('div', { class: 'row first last' }, h('div', { class: 'bub dots', role: 'img', 'aria-label': name + ' đang gõ' }, h('i'), h('i'), h('i')));
export const suggest = (sug, use) => h('div', { class: 'sugs' }, sug.map((g, i) => h('div', { class: 'sug' }, h('button', { class: 'use', type: 'button', onclick: () => use(g[0]) }, h('span', { lang: 'en' }, g[0]), sug.length > 1 && h('small', {}, TONES[i] + ': ' + g[1])), listen(g[0]))));

// Ô soạn tin: Enter để gửi, tự cao theo chữ, không cướp bàn phím trên điện thoại khi chọn gợi ý.
export function composer(onsend, onkey) {
  const input = h('textarea', { id: 'msg', rows: 1, placeholder: 'Nhắn bằng tiếng Anh...', 'aria-label': 'Tin nhắn', autocapitalize: 'sentences', enterkeyhint: 'send', lang: 'en' });
  const btn = h('button', { class: 'ic send', type: 'submit', 'aria-label': 'Gửi', disabled: true }, icon('send'));
  const grow = () => { input.style.height = '44px'; input.style.height = Math.min(120, Math.max(44, input.scrollHeight + 2)) + 'px'; btn.disabled = !input.value.trim(); };
  const submit = e => { e?.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; grow(); onsend(v); };
  input.oninput = () => { onkey?.(); grow(); };
  input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } };
  return { el: h('div', { class: 'comp' }, input, btn), submit, use(text) { input.value = text; grow(); if (matchMedia('(pointer:fine)').matches) input.focus(); } };
}
export const hintSwitch = (settings, onchange) => {
  const b = h('button', { class: 'switch', role: 'switch', type: 'button', 'aria-checked': String(!!settings.hints), onclick: () => { settings.hints = !settings.hints; b.setAttribute('aria-checked', String(settings.hints)); onchange(); } }, 'Gợi ý câu trả lời'); b.sync = () => { b.setAttribute('aria-checked', String(!!settings.hints)); onchange(); }; return b;
};
