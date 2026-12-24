import { h, icon, avatar } from '../ui.js';
import { GOALS, isDue, streak, studied, startOfDay, dayKey } from '../logic.js';

// Việc của hôm nay: ôn câu đến hạn, nhắn với một người, phản ứng vài bối cảnh.
export function plan({ settings, progress, notes, personas }) {
  const goal = GOALS[settings.goal] || GOALS[10], t = progress.today(), due = notes().filter(n => isDue(n)).length;
  const who = personas[Math.floor(startOfDay(Date.now()) / 864e5) % personas.length];
  const step = (kind, id, max) => ({ kind, id, max, n: Math.min(max, t[kind] || 0), done: (t[kind] || 0) >= max });
  return { who, due, steps: [step('review', 'review', Math.min(goal.review, (t.review || 0) + due)), step('turns', 'talk-' + who.id, goal.turns), step('scenes', 'react', goal.scenes)] };
}
export function todayView({ settings, saveSettings, progress, notes, personas, go, redraw }) {
  const p = plan({ settings, progress, notes, personas }), next = p.steps.find(s => !s.done), days = progress.data.days, run = streak(days), any = p.steps.some(s => s.n);
  const text = {
    review: ['Ôn câu', s => !s.max ? 'Hôm nay chưa có câu đến hạn' : `${s.n}/${s.max} câu`, h('span', { class: 'mark' }, icon('book'))],
    turns: ['Nhắn với ' + p.who.name, s => `${s.n}/${s.max} lượt`, avatar(p.who)],
    scenes: ['Phản ứng', s => `${s.n}/${s.max} bối cảnh`, h('span', { class: 'mark' }, icon('react'))],
  };
  const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Thời gian học' }, Object.keys(GOALS).map(m => h('button', { class: 'chip', 'aria-pressed': String(+m === settings.goal), onclick: () => { settings.goal = +m; saveSettings(); redraw(); } }, m + ' phút')));
  const week = h('div', { class: 'week' }, [-6, -5, -4, -3, -2, -1, 0].map(i => { const d = new Date(startOfDay(Date.now(), i)), on = studied(days[dayKey(d)]);
    return h('div', { class: (on ? 'on' : '') + (i ? '' : ' now') }, h('span', { 'aria-hidden': 'true' }, on && icon('check')), h('small', { 'aria-label': `${i ? d.toLocaleDateString('vi-VN', { weekday: 'long' }) : 'Hôm nay'}, ${on ? 'có học' : 'chưa học'}` }, i ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] : 'Nay')); }));
  const sub = !next ? 'Đủ bài rồi, giỏi ghê.' : any ? 'Bạn đang làm dở nè.' : 'Vài phút thôi nhé.';
  return [sub,
    chips,
    h('section', { class: 'box steps' }, p.steps.map(s => { const [name, info, pic] = text[s.kind], empty = s.kind === 'review' && !s.max;
      return h('button', { class: 'step', disabled: empty, onclick: () => go(s.id) }, pic, h('span', { class: 'l' }, h('b', {}, name), h('small', {}, info(s))), s.done && !empty && h('span', { class: 'done', role: 'img', 'aria-label': 'Xong' }, icon('check'))); })),
    next ? h('button', { class: 'btn main', onclick: () => go(next.id) }, any ? 'Học tiếp' : 'Bắt đầu') : h('button', { class: 'btn alt', onclick: () => go('chat') }, 'Nhắn tiếp cho vui'),
    h('section', { class: 'box' }, h('h2', {}, run > 1 ? `${run} ngày liền` : 'Tuần này'), week)];
}
