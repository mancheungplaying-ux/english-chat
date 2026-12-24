import { canSpeak, speak } from './speech.js';
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'class') el.className = v; else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false)); return el;
}
const NS = 'http://www.w3.org/2000/svg';
const svg = (cls, box, paths) => {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', box); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true');
  for (const [d, fill] of paths) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (fill) p.setAttribute('fill', fill); s.append(p); } return s;
};
const I = {
  chat: 'M4 5h16v11H10l-5 4v-4H4z', book: 'M5 4h13v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11M9 8h5', me: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
  back: 'M15 5l-7 7 7 7', send: 'M12 20V5M6 11l6-6 6 6', play: 'M5 10v4h3l5 4V6L8 10zM16 9c1.5 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11', save: 'M7 4h10v16l-5-4-5 4z', x: 'M6 6l12 12M18 6L6 18', bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
};
export const icon = n => svg('i', '0 0 24 24', [[I[n]]]);
export const gem = (c, small) => svg('gem' + (small ? ' s' : ''), '0 0 60 60', [
  ['M18 8h24l14 16-26 30L4 24z', c[1]], ['M18 8h24l-5 16H23z', c[2]], ['M18 8l5 16H4z', c[3]], ['M42 8l14 16H37z', c[1]], ['M23 24h14l-7 30z', c[1]], ['M37 24h19L30 54z', c[0]], ['M4 24h19l7 30z', c[2]]]);
export const listen = text => canSpeak && h('button', { class: 'ic', 'aria-label': 'Nghe: ' + text, onclick: e => { e.stopPropagation(); speak(text); } }, icon('play'));
let tt;
export function toast(msg, action, fn) {
  const t = document.getElementById('toast'); t.replaceChildren(msg, ...(action ? [h('button', { onclick: () => { t.classList.remove('on'); fn(); } }, action)] : []));
  t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), action ? 6000 : 2400);
}
export function sheet(title, ...kids) {
  const s = document.getElementById('sheet'), before = document.activeElement;
  const close = () => { s.hidden = true; s.replaceChildren(); removeEventListener('keydown', esc); before?.focus?.({ preventScroll: true }); };
  const esc = e => e.key === 'Escape' && close();
  const x = h('button', { class: 'ic', 'aria-label': 'Đóng', onclick: close }, icon('x'));
  s.replaceChildren(h('div', { class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('div', { class: 'hd' }, h('h2', {}, title), x), ...kids));
  s.onclick = e => e.target === s && close(); s.hidden = false; addEventListener('keydown', esc); x.focus({ preventScroll: true }); return close;
}
