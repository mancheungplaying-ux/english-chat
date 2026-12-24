import test from 'node:test';
import assert from 'node:assert/strict';
import { beats, topics } from '../content/beats.js';
import { phrases, audience } from '../content/phrases.js';
import { same, intent, isVietnamese, askedMeaning, asksBack, findPhrases, typingMs, dayKey, similarity } from '../js/logic.js';
import { personas, topicsFor } from '../content/personas.js';
import { voices } from '../content/voices.js';
import { createEngine as make } from '../js/chat.js';
import { scenes } from '../content/scenes.js';
import { dialogues } from '../content/dialogues.js';
import { nextOf } from '../js/progress.js';
const createEngine = (o, who = 'aqua') => make({ voice: voices[who], ...o });

test('hiểu dạng rút gọn và viết tắt', () => {
  assert.ok(same("I'm gonna be late", 'I am going to be late.'));
  assert.ok(same('idk tbh', "I don't know, to be honest"));
  assert.ok(!same("I can come", "I can't come"));
  assert.equal(similarity('', ''), 0);
  assert.doesNotThrow(() => same('constructor', 'toString'));
});
test('nhận ý định', () => {
  for (const [s, i] of [["nah I'm good", 'no'], ['yeah totally', 'yes'], ["i'm so tired", 'tired'], ['not good', 'bad'], ['gotta go, ttyl', 'bye'],
    ['omw!!', 'sorry'], ['hahaha', 'laugh'], ['where is it?', 'ask'], ["idk maybe", 'maybe'], ["I don't know", 'maybe'], ["I don't have pets", 'no'], ['purple window', 'any'], ["I'm not busy", 'no']]) assert.equal(intent(s), i, s);
});
test('tiếng Việt, hỏi nghĩa, hỏi ngược', () => {
  assert.ok(isVietnamese('mình mệt quá')); assert.ok(!isVietnamese('I love café'));
  assert.equal(askedMeaning('what does "omw" mean?'), 'omw'); assert.equal(askedMeaning('what do you do?'), null);
  assert.ok(asksBack('good, wbu?')); assert.ok(!asksBack('I like you'));
  assert.deepEqual(findPhrases('Ok, omw! no worries', phrases).map(p => p[0]), ['omw', 'no worries']);
});
const pair = (l, where) => assert.ok(l.length === 2 && l[0]?.trim() && l[1]?.trim(), where + ' ' + JSON.stringify(l));
test('nội dung đủ phần', () => {
  assert.ok(beats.length >= 100); assert.equal(new Set(beats.map(b => b.id)).size, beats.length);
  const asked = new Set(), ids = new Set([...beats.map(b => b.id), ...Object.keys(topics)]);
  for (const b of beats) {
    const who = personas.find(p => p.topics.includes(b.topic)); assert.ok(who && [1, 2, 3].includes(b.level), b.id);
    assert.ok(b.turns.length >= 3, b.id);
    for (const [k, v] of Object.entries(b.hook)) { assert.ok(ids.has(k), b.id + ' ~ ' + k); v.forEach(l => pair(l, b.id)); }
    for (const t of b.turns) {
      const q = t.say.map(l => l[0]).join(' ').toLowerCase(); assert.ok(!asked.has(q), 'trùng: ' + q); asked.add(q);
      assert.equal(t.sug.length, 3, b.id + ' ' + q); assert.ok(t.on.any, b.id + ' ' + q);
      for (const l of [...t.say, ...Object.values(t.on).flat(), ...(t.me || [])]) pair(l, b.id);
      for (const g of t.sug) { pair(g.slice(0, 2), b.id); assert.ok(t.on[g[2]] || voices[who.id].ack[g[2]], `${b.id}: #${g[2]} chưa có câu đáp`); }
      for (const k of Object.keys(t.on)) assert.ok(k === 'any' || k in voices.aqua.ack || t.sug.some(g => g[2] === k), `${b.id}: @${k} không ai dùng`);
    }
  }
  assert.deepEqual(Object.keys(topics).filter(k => beats.filter(b => b.topic === k).length < 10), []);
  assert.ok(phrases.length >= 145); assert.equal(new Set(phrases.map(p => p[0])).size, phrases.length);
  for (const p of phrases) assert.ok(audience[p[3]] && p[2], p[0]);
});
test('chọn câu mẫu nào thì bot đáp đúng câu đã soạn cho câu đó', () => {
  for (const b of beats) { const who = personas.find(p => p.topics.includes(b.topic)), e = createEngine({ beats, phrases }, who.id);
    b.turns.forEach((t, turn) => t.sug.forEach(g => {
      const { state, say } = e.reply({ beat: b.id, turn, recent: [b.id] }, [g[0]], { topics: who.topics });
      const want = t.on[g[2]] ? [t.on[g[2]]] : voices[who.id].ack[g[2]];
      assert.ok(!state.bye && want.some(w => JSON.stringify(say.slice(0, w.length)) === JSON.stringify(w)), `${b.id}: "${g[0]}" -> ${say[0][0]}`);
    })); }
});
test('tự viết câu đóng vai thì được đáp như bài làm, nói mệt hoặc chào thì vẫn hiểu', () => {
  const e = createEngine({ beats, phrases }, 'achiles'), s = { beat: 'own-mistake', turn: 1, recent: ['own-mistake'] };
  assert.equal(e.reply(s, ['Sorry about the wrong file, here is the new one']).say[0][0], 'Fast, short, no drama.');
  assert.equal(e.reply(s, ["I'm so tired today"]).say[0][0], 'Let me guess. Meetings.');
  assert.ok(e.reply(s, ['sorry I gotta go now, bye']).state.bye);
  assert.ok(!isVietnamese('Minh will cover for me') && isVietnamese('minh met qua'));
});
test('không dùng cùng một câu chuyển hai lần liền', () => {
  const e = createEngine({ beats, phrases }, 'milo'), topics = personas[2].topics; let [s] = e.start(topics), prev;
  for (let i = 0; i < 300; i++) { const r = e.reply(s, ['purple'], { topics }); if (r.state.beat !== s.beat) { assert.notEqual(r.state.bridge, prev); prev = r.state.bridge; } s = r.state; }
});
test('14 đoạn cũ còn đủ lượt để cuộc chat đang dở chạy tiếp', () => {
  for (const id of ['day-check', 'late-work', 'meeting', 'coffee', 'hotel', 'food', 'ranked', 'pets', 'novel', 'makeup', 'ring', 'ai-tools', 'movie', 'habits']) assert.equal(beats.find(b => b.id === id)?.turns.length, 3, id);
});
test('mỗi người một giọng, đủ các loại câu', () => {
  for (const p of personas) {
    const v = voices[p.id]; assert.deepEqual(Object.keys(v.ack).sort(), Object.keys(voices.aqua.ack).sort());
    for (const l of [...Object.values(v.ack).flat(2), ...v.me.flat(), ...v.vn, ...v.bye.flat(), ...v.back.flat(), ...v.huh, ...v.bridge.flat()]) pair(l, p.id);
  }
});
for (const p of personas) test('500 lượt với ' + p.name + ': không kết thúc, không lặp đoạn quá sớm', () => {
  const mine = topicsFor(p, Object.keys(topics)), e = createEngine({ beats, phrases }, p.id); let [s] = e.start(mine, p.first); const seq = [s.beat];
  const lines = ['yes', 'no', 'lol', 'what?', 'purple', 'so tired', 'ok bye', 'mình không biết', 'good wbu?'];
  for (let i = 0; i < 500; i++) {
    const r = e.reply(s, [lines[i % lines.length]], { topics: mine });
    assert.ok(r.say.length > 0); assert.ok(e.turnOf(r.state));
    if (r.state.beat !== s.beat) { seq.push(r.state.beat); }
    s = r.state;
  }
  const gap = 15; assert.ok(seq.length > 60);
  seq.forEach((id, i) => assert.ok(!seq.slice(Math.max(0, i - gap), i).includes(id), id));
});
test('chỉ một chủ đề vẫn chạy', () => {
  const e = createEngine({ beats, phrases }); let [s] = e.start(['game']);
  for (let i = 0; i < 20; i++) { s = e.reply(s, ['yes'], { topics: ['game'] }).state; assert.equal(beats.find(b => b.id === s.beat).topic, 'game'); }
});
test('chen ngang thì câu hỏi dở vẫn được hỏi', () => {
  const e = createEngine({ beats, phrases }); const [s] = e.start([], 'pets');
  const r = e.reply(s, ['hello'], { unsent: [['Q', 'q']] });
  assert.deepEqual(r.say.at(-1), ['Q', 'q']); assert.equal(r.state.turn, 0);
});
test('nhịp gõ và ngày', () => {
  assert.ok(typingMs('ok', () => 0) >= 700); assert.ok(typingMs('x'.repeat(500), () => 1) <= 5750);
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});
test('ba nhân vật chia hết chủ đề, không trùng, chỉ nói mảng của mình', () => {
  assert.deepEqual(personas.flatMap(p => p.topics).sort(), Object.keys(topics).sort());
  const e = createEngine({ beats, phrases });
  for (const p of personas) {
    assert.ok(p.topics.includes(beats.find(b => b.id === p.first).topic));
    const mine = topicsFor(p, Object.keys(topics)); let [s] = e.start(mine, p.first);
    for (let i = 0; i < 60; i++) { assert.ok(p.topics.includes(beats.find(b => b.id === s.beat).topic)); s = e.reply(s, ['yes'], { topics: mine }).state; }
  }
  assert.deepEqual(topicsFor(personas[2], ['pet', 'work']), ['pet']);
  assert.deepEqual(topicsFor(personas[1], ['pet']), personas[1].topics);
});
test('80 bối cảnh Phản ứng đủ phần, mỗi chủ đề 10', () => {
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length); assert.equal(new Set(scenes.map(s => s.context)).size, scenes.length);
  for (const k of Object.keys(topics)) assert.equal(scenes.filter(s => s.topic === k).length, 10, k);
  for (const s of scenes) {
    assert.ok(s.context && s.who && s.note && [1, 2, 3].includes(s.level), s.id); assert.equal(s.sug.length, 3, s.id);
    for (const l of [...s.say, ...s.sug]) pair(l, s.id);
  }
});
test('20 đoạn A & B đủ phần, cả hai vai đều có lời', () => {
  assert.equal(dialogues.length, 20); assert.equal(new Set(dialogues.map(d => d.id)).size, 20);
  for (const d of dialogues) {
    assert.ok(d.id.startsWith('ab-') && topics[d.topic] && d.title && d.context && d.roles.length === 2, d.id);
    assert.ok(d.lines.length >= 8 && d.lines.length <= 12, d.id);
    for (const w of ['A', 'B']) assert.ok(d.lines.filter(l => l[0] === w).length >= 4, d.id);
    for (const l of d.lines) pair(l.slice(1), d.id);
  }
});
test('chọn bối cảnh: món mới trước, hết thì món lâu nhất, không lặp món vừa xong', () => {
  const list = ['a', 'b', 'c'].map(id => ({ id, topic: 'pet' }));
  assert.equal(nextOf(list, { a: 1, b: 2 }, ['pet']).id, 'c');
  assert.equal(nextOf(list, { a: 1, b: 2, c: 3 }, ['pet']).id, 'a');
  assert.equal(nextOf(list, { a: 1, b: 2, c: 3 }, ['pet'], 'a').id, 'b');
  assert.ok(nextOf(list, {}, ['work']));
});
