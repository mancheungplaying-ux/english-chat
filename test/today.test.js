import test from 'node:test';
import assert from 'node:assert/strict';
import { schedule, isDue, startOfDay, streak, studied, nudgeLevel, dayKey } from '../js/logic.js';
import { weighted, nextOf } from '../js/progress.js';
import { plan } from '../js/views/today.js';
import { personas } from '../content/personas.js';

const at = (y, m, d, hh = 12) => new Date(y, m, d, hh).getTime();
test('câu cũ chưa có lịch đến hạn ngay; câu mới đến hạn từ đầu ngày hẹn', () => {
  assert.ok(isDue({}, 1)); const now = at(2026, 0, 31, 23), n = schedule({}, 1, now);
  assert.equal(n.gap, 1); assert.equal(n.due, at(2026, 1, 1, 0)); assert.ok(!isDue(n, now)); assert.ok(isDue(n, at(2026, 1, 1, 0)));
});
test('lịch ôn: quên thì gặp lại ngay, dễ xa hơn nhớ, nhớ xa hơn khó, có trần', () => {
  const now = at(2026, 5, 10); let n = {};
  assert.ok(isDue(schedule({ gap: 20 }, 0, now), now));
  for (let i = 0; i < 12; i++) { const [k, m, e] = [1, 2, 3].map(g => schedule(n, g, now).gap); assert.ok(k <= m && m <= e, `${k} ${m} ${e}`); const x = schedule(n, 2, now); assert.ok(x.gap > (n.gap || 0) || x.gap === 180); n = x; }
  assert.equal(n.gap, 180); for (let i = 0; i < 20; i++) n = { ...n, ...schedule(n, 0, now) }; assert.ok(n.ease >= 1.4);
});
test('chuỗi ngày: qua tháng, hôm nay chưa học vẫn giữ, bỏ một ngày thì tính lại', () => {
  const now = at(2026, 2, 2), ok = { turns: 3 }, key = i => dayKey(new Date(startOfDay(now, i)));
  assert.equal(streak({}, now), 0);
  const days = { [key(-1)]: ok, [key(-2)]: ok, [key(-3)]: ok }; assert.equal(streak(days, now), 3);
  assert.equal(streak({ ...days, [key(0)]: ok }, now), 4); assert.equal(streak({ ...days, [key(0)]: { turns: 1 } }, now), 3);
  assert.equal(streak({ [key(0)]: ok, [key(-2)]: ok }, now), 1); assert.ok(!studied({ turns: 2 }) && studied({ turns: 1, review: 1, scenes: 1 }));
});
test('độ khó nhích đúng hướng và không ra ngoài 1–3', () => {
  const sug = [['hey there my friend', 'x']], up = nudgeLevel(2, { text: 'I had rice with my family', sug, hints: false });
  assert.ok(up > 2 && nudgeLevel(2, { text: 'hey there my friend', sug, hints: true }) < 2 && nudgeLevel(2, { text: 'mình không biết', sug, hints: false }) < 2);
  let l = 1.5; for (let i = 0; i < 99; i++) l = nudgeLevel(l, { text: 'I had rice with my family', sug, hints: false }); assert.equal(l, 3);
  for (let i = 0; i < 199; i++) l = nudgeLevel(l, { text: 'mình không biết', sug, hints: true }); assert.equal(l, 1);
});
test('đoạn gần mức được chọn nhiều hơn nhưng mức khác vẫn xuất hiện', () => {
  const list = [1, 2, 3].map(level => ({ level, id: 'x' + level, topic: 'pet' })), n = { 1: 0, 2: 0, 3: 0 };
  for (let i = 0; i < 3000; i++) n[weighted(list, 3).level]++;
  assert.ok(n[3] > n[2] && n[2] > n[1] && n[1] > 50, JSON.stringify(n)); assert.ok(nextOf(list, {}, ['pet'], null, () => 0.999, 1));
});
test('bài hôm nay: không có câu đến hạn thì bỏ qua phần ôn, câu ôn xong không làm mục tiêu tụt', () => {
  const mk = (today, notes, goal = 10) => plan({ settings: { goal }, progress: { today: () => today }, notes: () => notes, personas });
  assert.deepEqual(mk({}, []).steps.map(s => s.done), [true, false, false]);
  assert.equal(mk({}, [{}, {}, {}]).steps[0].max, 3); const p = mk({ review: 1 }, [{}, {}]); assert.equal(p.steps[0].max, 3); assert.equal(p.steps[0].n, 1);
  assert.equal(mk({}, Array(40).fill({}), 20).steps[0].max, 12); assert.ok(mk({ review: 5, turns: 6, scenes: 2 }, Array(9).fill({})).steps.every(s => s.done));
});
