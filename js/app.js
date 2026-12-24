import { h, icon, avatar, heroArt, listen, toast, sheet } from './ui.js';
import * as store from './store.js';
import { createEngine } from './chat.js';
import { same, isDue, startOfDay } from './logic.js';
import { voices } from '../content/voices.js';
import { beats, topics } from '../content/beats.js';
import { phrases } from '../content/phrases.js';
import { personas } from '../content/personas.js';
import { chatView } from './views/chat.js';
import { reactView } from './views/react.js';
import { abView, abList } from './views/ab.js';
import { todayView, plan } from './views/today.js';
import { reviewView } from './views/review.js';
import { openProgress } from './progress.js';
import { phraseItem } from './views/parts.js';

const app = document.getElementById('app');
const settings = { goal: 10, hints: true, fast: false, theme: '', topics: Object.keys(topics), ...await store.get('settings', {}) };
const progress = await openProgress();
const engines = Object.fromEntries(personas.map(p => [p.id, createEngine({ beats, phrases, voice: voices[p.id], level: () => progress.data.level })]));
let notes = await store.get('notes', []);
const saveSettings = () => store.set('settings', { ...settings }).catch(() => toast('Chưa lưu được cài đặt'));
const saveNotes = () => store.set('notes', notes).catch(() => toast('Chưa lưu được sổ câu'));
const theme = () => {
  const r = document.documentElement; if (settings.theme) r.dataset.theme = settings.theme; else delete r.dataset.theme;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => theme());
theme();
const notebook = { add(en, vi, ctx) {
  if (notes.some(n => same(n.en, en))) return toast('Câu này đã có trong sổ');
  notes = [{ id: crypto.randomUUID?.() || String(Date.now() + Math.random()), en, vi, ctx: ctx || undefined, at: Date.now(), due: startOfDay(Date.now(), 1) }, ...notes]; saveNotes(); toast('Đã lưu vào sổ câu');
} };

// Bàn phím iPhone che phần dưới: co app theo vùng nhìn thấy.
const vv = globalThis.visualViewport;
const fit = () => { if (!vv) return; const r = document.documentElement; r.style.setProperty('--vh', vv.height + 'px'); app.classList.toggle('kb', innerHeight - vv.height > 120); scrollTo(0, 0); const l = document.querySelector('.log'); if (l) l.scrollTop = l.scrollHeight; };
vv?.addEventListener('resize', fit); fit();

const update = (id, part) => { notes = notes.map(n => n.id === id ? { ...n, ...part } : n); saveNotes(); };
const todayArgs = { settings, progress, notes: () => notes, personas };
// Cộng một việc vào hôm nay; vừa đủ phần nào thì báo nhẹ một câu.
function count(kind) {
  const before = plan(todayArgs).steps.find(s => s.kind === kind).done; progress.add(kind);
  const p = plan(todayArgs), s = p.steps.find(s => s.kind === kind);
  if (!before && s.done && s.max && (kind !== 'turns' || location.hash === '#' + s.id)) toast(p.steps.every(s => s.done) ? 'Đủ bài hôm nay rồi!' : 'Xong phần này rồi.', 'Về Hôm nay', () => go('today'));
}
function onturn(info) {
  count('turns');
  if (progress.turn(info)) toast('Bạn tự viết được nhiều câu rồi. Thử tắt gợi ý nhé?', 'Tắt', () => { settings.hints = false; saveSettings(); document.querySelector('.hintbar .switch')?.sync?.(); });
}

const TABS = [['today', 'Hôm nay', 'today'], ['chat', 'Hội thoại', 'chat'], ['notes', 'Sổ câu', 'book'], ['me', 'Tôi', 'me']];
const tabs = cur => h('nav', { class: 'tabs', 'aria-label': 'Mục chính' }, TABS.map(([id, label, ic]) => h('button', { 'aria-current': id === cur || (id === 'chat' && cur === 'ab') ? 'page' : null, onclick: () => go(id) }, icon(ic), label)));
const shell = (cur, title, sub, ...kids) => app.replaceChildren(h('header', { class: 'top' + (cur === 'today' ? ' hero' : '') }, h('div', {}, h('h1', {}, title), sub && h('p', {}, sub)), cur === 'today' && heroArt()), h('main', { class: 'page' }, kids), tabs(cur));

let home = 'today';
const views = {
  today() { home = 'today'; return () => { document.getElementById('toast').classList.remove('on'); const [sub, ...kids] = todayView({ ...todayArgs, saveSettings, go, redraw: () => views.today()() }); shell('today', 'Hôm nay', sub, ...kids); }; },
  async chat() {
    home = 'chat';
    const rows = await Promise.all(personas.map(async p => {
      const d = await store.get('chat:' + p.id) || (p.was && await store.get('chat:' + p.was)), last = d?.msgs.at(-1), wait = !last || last.from === 'bot';
      return h('button', { class: 'friend', onclick: () => go('talk-' + p.id) }, avatar(p), h('div', { class: 'l' }, h('b', {}, p.name), h('span', { lang: last ? 'en' : null }, last ? (last.from === 'me' ? 'Bạn: ' : '') + last.en : p.about)),
        last ? h('time', {}, new Date(last.at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })) : null, wait && h('i', { class: 'dot', role: 'img', 'aria-label': 'Đang chờ bạn trả lời' }));
    }));
    return () => shell('chat', 'Hội thoại', 'Nhắn vài tin, thế là học rồi.', ...rows,
      h('h2', { class: 'sec' }, 'Luyện thêm'),
      h('button', { class: 'friend', onclick: () => go('react') }, h('span', { class: 'mark' }, icon('react')), h('div', { class: 'l' }, h('b', {}, 'Phản ứng'), h('span', {}, 'Gặp tình huống này, bạn nhắn gì?'))),
      h('button', { class: 'friend', onclick: () => go('ab') }, h('span', { class: 'mark' }, icon('ear')), h('div', { class: 'l' }, h('b', {}, 'Xem A & B'), h('span', {}, 'Đọc, nghe, rồi vào vai'))),
      h('section', { class: 'box' }, h('h2', {}, 'Mẹo khi nhắn'), h('p', {}, 'Chạm vào một tin để xem nghĩa, nghe đọc và lưu câu.'), h('p', {}, 'Gặp từ lạ, cứ hỏi thẳng: ', h('b', { lang: 'en' }, 'what does "omw" mean?')), h('p', { class: 'note' }, 'Hiện bot dùng tin soạn sẵn nên chưa hiểu hết mọi câu.')),
      !store.persistent && h('p', { class: 'note' }, 'Trình duyệt đang chặn lưu trữ, nên tin nhắn sẽ mất khi đóng app.'));
  },
  ab() { return () => { shell('ab', 'Xem A & B', 'Chọn một đoạn để đọc và vào vai.', h('button', { class: 'link start', onclick: () => go('chat') }, 'Về Hội thoại'), ...abList({ progress, open: go })); }; },
  notes() {
    home = 'notes';
    const due = h('div', { class: 'due' }), list = h('section', { class: 'box' }), q = h('input', { class: 'field', id: 'find', type: 'search', placeholder: 'Tìm tiếng Anh hoặc tiếng Việt', 'aria-label': 'Tìm trong sổ câu' });
    const del = n => { const old = notes; notes = notes.filter(x => x !== n); saveNotes(); draw(); toast('Đã xoá', 'Hoàn tác', () => { notes = old; saveNotes(); draw(); }); };
    const edit = n => {
      const en = h('input', { class: 'field', id: 'en', lang: 'en', placeholder: 'Câu tiếng Anh', 'aria-label': 'Câu tiếng Anh' }), vi = h('input', { class: 'field', id: 'vi', placeholder: 'Nghĩa tiếng Việt', 'aria-label': 'Nghĩa' });
      en.value = n?.en || ''; vi.value = n?.vi || '';
      const close = sheet(n ? 'Sửa câu' : 'Thêm câu', en, vi, h('button', { class: 'btn', onclick: () => {
        const e = en.value.trim(), v = vi.value.trim(); if (!e) return en.focus();
        if (n) { notes = notes.map(x => x === n ? { ...x, en: e, vi: v } : x); saveNotes(); } else notebook.add(e, v); close(); draw(); } }, 'Lưu'));
    };
    const draw = () => {
      const wait = notes.filter(n => isDue(n)).length; due.replaceChildren(wait ? h('button', { class: 'btn', onclick: () => go('review') }, `Ôn ${wait} câu đến hạn`) : '');
      const k = q.value.trim().toLowerCase(), hit = (...a) => a.some(s => s?.toLowerCase().includes(k));
      const mine = notes.filter(n => hit(n.en, n.vi)), sl = phrases.filter(p => hit(p[0], p[1], p[2]));
      list.replaceChildren(h('h2', {}, 'Câu của bạn'), ...(mine.length ? mine.map(n => h('div', { class: 'item' }, h('div', { role: 'button', tabindex: 0, onclick: () => edit(n), onkeydown: e => e.key === 'Enter' && edit(n) }, h('b', { lang: 'en' }, n.en), h('span', {}, n.vi)), listen(n.en), h('button', { class: 'ic', 'aria-label': 'Xoá ' + n.en, onclick: () => del(n) }, icon('bin')))) :
        [h('p', { class: 'note' }, k ? 'Không có câu nào khớp.' : 'Chưa có câu nào. Chạm vào tin nhắn trong chat rồi bấm dấu trang để lưu.')]),
        h('button', { class: 'btn alt', onclick: () => edit() }, 'Thêm câu'),
        h('h2', {}, 'Viết tắt và câu đời thường'), ...sl.map(p => phraseItem(p)));
    };
    q.oninput = draw; draw();
    return () => shell('notes', 'Sổ câu', notes.length ? notes.length + ' câu đã lưu' : 'Câu hay để dùng lại', due, q, list);
  },
  me() {
    const sw = (label, key) => { const b = h('button', { class: 'switch', role: 'switch', 'aria-checked': String(!!settings[key]), onclick: () => { settings[key] = !settings[key]; b.setAttribute('aria-checked', String(settings[key])); saveSettings(); } }, label); return b; };
    const chips = h('div', { class: 'chips' }, Object.entries(topics).map(([id, name]) => { const b = h('button', { class: 'chip', 'aria-pressed': String(settings.topics.includes(id)), onclick: () => {
      const on = settings.topics.includes(id); if (on && settings.topics.length === 1) return toast('Giữ lại ít nhất một chủ đề');
      settings.topics = on ? settings.topics.filter(t => t !== id) : [...settings.topics, id]; b.setAttribute('aria-pressed', String(!on)); saveSettings(); } }, name); return b; }));
    const th = h('div', { class: 'chips' }, [['', 'Tự động'], ['light', 'Sáng'], ['soft', 'Dịu mắt'], ['dark', 'Tối']].map(([v, n]) => h('button', { class: 'chip', 'aria-pressed': String(settings.theme === v), onclick: e => { settings.theme = v; theme(); saveSettings(); for (const c of th.children) c.setAttribute('aria-pressed', String(c === e.currentTarget)); } }, n)));
    const wipe = () => { const close = sheet('Xoá toàn bộ dữ liệu?', h('p', {}, 'Tin nhắn, sổ câu và cài đặt trên máy này sẽ mất, không lấy lại được.'), h('button', { class: 'btn warn', onclick: async () => { await store.clear(); location.reload(); } }, 'Xoá hết'), h('button', { class: 'btn alt', onclick: () => close() }, 'Giữ lại')); };
    return () => shell('me', 'Tôi', null, h('section', { class: 'box' }, h('h2', {}, 'Khi nhắn tin'), sw('Gợi ý câu trả lời', 'hints'), sw('Trả lời nhanh, bỏ thời gian gõ', 'fast')),
      h('section', { class: 'box' }, h('h2', {}, 'Chủ đề bạn thích'), chips), h('section', { class: 'box' }, h('h2', {}, 'Giao diện'), th),
      h('section', { class: 'box' }, h('h2', {}, 'Dữ liệu'), h('p', { class: 'note' }, 'Mọi thứ đang nằm trên máy này, không gửi đi đâu.'), h('button', { class: 'btn warn', onclick: wipe }, 'Xoá dữ liệu')));
  },
};
let leave, token = 0;
async function route() {
  const t = ++token, id = location.hash.slice(1) || 'today', p = personas.find(p => 'talk-' + p.id === id);
  await leave?.(); leave = null; if (t !== token) return;
  if (p) { const l = await chatView(app, { persona: p, engine: engines[p.id], settings, saveSettings, notebook, onturn, back: () => go(home) }); if (t === token) leave = l; else l(); return; }
  if (id === 'react') { leave = reactView(app, { settings, saveSettings, notebook, progress, onDone: () => count('scenes'), back: () => go(home) }); return; }
  if (id === 'review') { leave = reviewView(app, { notes: () => notes, update, onDone: () => count('review'), back: () => go(home) }); return; }
  if (id.startsWith('ab-')) { leave = abView(app, { id, settings, saveSettings, notebook, progress, back: () => go('ab') }); return; }
  const show = await (Object.hasOwn(views, id) ? views[id] : views.today)(); if (t === token) show();
}
const go = id => { if (location.hash === '#' + id) route(); else location.hash = id; };
addEventListener('hashchange', route); route();
// Mở lại app sang ngày mới thì vẽ lại bài hôm nay.
addEventListener('visibilitychange', () => { if (!document.hidden && document.querySelector('.steps')) route(); });
