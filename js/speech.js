export const canSpeak = 'speechSynthesis' in globalThis;
const say = (text, rate, pitch) => {
  const u = new SpeechSynthesisUtterance(text);
  const v = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  u.voice = v.find(v => /en[-_]US/i.test(v.lang) && /samantha|ava|allison|natural|enhanced/i.test(v.name)) || v.find(v => /en[-_]US/i.test(v.lang)) || v[0] || null;
  u.lang = 'en-US'; u.rate = rate; u.pitch = pitch;
  speechSynthesis.speak(u);
};
export const hush = () => canSpeak && speechSynthesis.cancel();
export function speak(text, rate = 0.95) { if (canSpeak) { hush(); say(text, rate, 1); } }
// Đọc cả đoạn, hai vai khác cao độ để dễ phân biệt.
export function speakAll(lines) { if (canSpeak) { hush(); for (const [text, who] of lines) say(text, 0.95, who === 'A' ? 1.1 : 0.85); } }
