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
  for (const [d] of paths) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.append(p); } return s;
};
// Material Symbols Outlined, nét 400 (Apache 2.0)
const I = {
  react: 'm393-165 279-335H492l36-286-253 366h154l-36 255Zm-73 85 40-280H160l360-520h80l-40 320h240L400-80h-80Zm154-396Z',
  today: 'M284-338.18q-28-28.19-28-69Q256-448 284.18-476q28.19-28 69-28Q394-504 422-475.82q28 28.19 28 69Q450-366 421.82-338q-28.19 28-69 28Q312-310 284-338.18ZM180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z',
  ear: 'M328-120H180q-24 0-42-18t-18-42v-300q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v300q0 24-18 42t-42 18H632v-296h148v-64q0-125.36-87.5-212.68Q605-780 480-780t-212.5 87.32Q180-605.36 180-480v64h148v296Zm-60-236h-88v176h88v-176Zm424 0v176h88v-176h-88Zm-424 0h-88 88Zm424 0h88-88Z',
  check: 'M378-246 154-470l43-43 181 181 384-384 43 43-427 427Z',
  chat: 'M880-81 721-240H300q-24.75 0-42.37-17.63Q240-275.25 240-300v-80h440q24.75 0 42.38-17.63Q740-415.25 740-440v-280h80q24.75 0 42.38 17.62Q880-684.75 880-660v579ZM140-425l75-75h405v-320H140v395ZM80-280v-540q0-24.75 17.63-42.38Q115.25-880 140-880h480q24.75 0 42.38 17.62Q680-844.75 680-820v320q0 24.75-17.62 42.37Q644.75-440 620-440H240L80-280Zm60-220v-320 320Z',
  book: 'M560-574v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-610q-38 0-73 9.5T560-574Zm0 220v-49q33-13.5 67.5-20.25T700-430q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-390q-38 0-73 9t-67 27Zm0-110v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-500q-38 0-73 9.5T560-464ZM248-300q53.57 0 104.28 12.5Q403-275 452-250v-427q-45-30-97.62-46.5Q301.76-740 248-740q-38 0-74.5 9.5T100-707v434q31-14 70.5-20.5T248-300Zm264 50q50-25 98-37.5T712-300q38 0 78.5 6t69.5 16v-429q-34-17-71.82-25-37.82-8-76.18-8-54 0-104.5 16.5T512-677v427Zm-30 90q-51-38-111-58.5T248-239q-36.54 0-71.77 9T106-208q-23.1 11-44.55-3Q40-225 40-251v-463q0-15 7-27.5T68-761q42-20 87.39-29.5 45.4-9.5 92.61-9.5 63 0 122.5 17T482-731q51-35 109.5-52T712-800q46.87 0 91.93 9.5Q849-781 891-761q14 7 21.5 19.5T920-714v463q0 27.89-22.5 42.45Q875-194 853-208q-34-14-69.23-22.5Q748.54-239 712-239q-63 0-121 21t-109 58ZM276-489Z',
  me: 'M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-160v-94q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v94H160Zm60-60h520v-34q0-16-9.5-30.5T707-306q-64-31-117-42.5T480-360q-57 0-111 11.5T252-306q-14 7-23 21.5t-9 30.5v34Zm324.5-346.5Q570-592 570-631t-25.5-64.5Q519-721 480-721t-64.5 25.5Q390-670 390-631t25.5 64.5Q441-541 480-541t64.5-25.5ZM480-631Zm0 411Z',
  back: 'M655-80 255-480l400-400 56 57-343 343 343 343-56 57Z',
  send: 'M450-160v-526L202-438l-42-42 320-320 320 320-42 42-248-248v526h-60Z',
  play: 'M560-131v-62q97-28 158.5-107.5T780-481q0-101-61-181T560-769v-62q124 28 202 125.5T840-481q0 127-78 224.5T560-131ZM120-360v-240h160l200-200v640L280-360H120Zm420 48v-337q55 17 87.5 64T660-480q0 57-33 104t-87 64ZM420-648 307-540H180v120h127l113 109v-337Zm-94 168Z',
  save: 'M200-120v-665q0-24 18-42t42-18h440q24 0 42 18t18 42v665L480-240 200-120Zm60-91 220-93 220 93v-574H260v574Zm0-574h440-440Z',
  x: 'm249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z',
  bin: 'M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570ZM367-266h60v-399h-60v399Zm166 0h60v-399h-60v399ZM261-750v570-570Z',
};
export const icon = n => svg('i', '0 -960 960 960', [[I[n]]]);
const GEM = ['M18 8h24l14 16-26 30L4 24z', 'M18 8h24l-5 16H23z', 'M18 8l5 16H4z', 'M37 24h19L30 54z', 'M4 24h19l7 30z'];
export const gem = cls => svg('gem ' + cls, '0 0 60 60', GEM.map(d => [d]));
export const avatar = (p, small) => h('span', { class: `ava ${p.id}${small ? ' s' : ''}` }, gem(''));
// Hình đầu trang: bong bóng chat ôm viên đá.
export const heroArt = () => h('div', { class: 'art', 'aria-hidden': 'true' }, svg('balloon', '0 0 120 110', [['M26 8h68a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18H58L34 104V84h-8A18 18 0 0 1 8 66V26A18 18 0 0 1 26 8z']]), gem('big'));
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
