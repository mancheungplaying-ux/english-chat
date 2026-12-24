import test from 'node:test';
import assert from 'node:assert/strict';
import { beats, topics } from '../content/beats.js';
import { phrases, audience } from '../content/phrases.js';
import { same, intent, isVietnamese, askedMeaning, asksBack, findPhrases, typingMs, dayKey, similarity } from '../js/logic.js';
import { personas, topicsFor } from '../content/personas.js';
import { createEngine } from '../js/chat.js';

test('hiểu dạng rút gọn và viết tắt', () => {
  assert.ok(same("I'm gonna be late", 'I am going to be late.'));
  assert.ok(same('idk tbh', "I don't know, to be honest"));
  assert.ok(!same("I can come", "I can't come"));
  assert.equal(similarity('', ''), 0);
  assert.doesNotThrow(() => same('constructor', 'toString'));
});
test('nhận ý định', () => {
  for (const [s, i] of [["nah I'm good", 'no'], ['yeah totally', 'yes'], ["i'm so tired", 'tired'], ['not good', 'bad'], ['gotta go, ttyl', 'bye'],
    ['omw!!', 'sorry'], ['hahaha', 'laugh'], ['where is it?', 'ask'], ["idk maybe", 'no'], ['purple window', 'any'], ["I'm not busy", 'no']]) assert.equal(intent(s), i, s);
});
test('tiếng Việt, hỏi nghĩa, hỏi ngược', () => {
  assert.ok(isVietnamese('mình mệt quá')); assert.ok(!isVietnamese('I love café'));
  assert.equal(askedMeaning('what does "omw" mean?'), 'omw'); assert.equal(askedMeaning('what do you do?'), null);
  assert.ok(asksBack('good, wbu?')); assert.ok(!asksBack('I like you'));
  assert.deepEqual(findPhrases('Ok, omw! no worries', phrases).map(p => p[0]), ['omw', 'no worries']);
});
test('nội dung đủ phần', () => {
  assert.equal(new Set(beats.map(b => b.id)).size, beats.length);
  for (const b of beats) {
    assert.ok(topics[b.topic]); assert.ok(b.hook.any); assert.ok(b.next.every(n => topics[n] && n !== b.topic), b.id);
    for (const t of b.turns) {
      assert.equal(t.sug.length, 3, b.id); assert.ok(t.on.any, b.id);
      for (const l of [...t.say, ...Object.values(t.on).flat(), ...(t.me || [])]) assert.ok(l.length === 2 && l[0] && l[1], b.id + l);
      for (const g of t.sug) assert.ok(g.length === 3 && g.every(Boolean), b.id);
    }
  }
  assert.deepEqual(Object.keys(topics).filter(k => !beats.some(b => b.topic === k)), []);
  for (const p of phrases) assert.ok(audience[p[3]] && p[2]);
});
test('500 lượt: không kết thúc, không lặp đoạn quá sớm', () => {
  const e = createEngine({ beats, phrases }); let [s] = e.start(); const seq = [s.beat];
  const lines = ['yes', 'no', 'lol', 'what?', 'purple', 'so tired', 'ok bye', 'mình không biết', 'good wbu?'];
  for (let i = 0; i < 500; i++) {
    const r = e.reply(s, [lines[i % lines.length]]);
    assert.ok(r.say.length > 0); assert.ok(e.turnOf(r.state));
    if (r.state.beat !== s.beat) { seq.push(r.state.beat); }
    s = r.state;
  }
  const gap = Math.min(15, beats.length - 1);
  seq.forEach((id, i) => assert.ok(!seq.slice(Math.max(0, i - gap), i).includes(id), id));
});
test('chỉ một chủ đề vẫn chạy', () => {
  const e = createEngine({ beats, phrases }); let [s] = e.start(['game']);
  for (let i = 0; i < 20; i++) { s = e.reply(s, ['yes'], { topics: ['game'] }).state; assert.equal(s.beat, 'ranked'); }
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
