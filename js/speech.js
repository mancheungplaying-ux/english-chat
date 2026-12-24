export const canSpeak = 'speechSynthesis' in globalThis;
export function speak(text, rate = 0.95) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  u.voice = v.find(v => /en[-_]US/i.test(v.lang) && /samantha|ava|allison|natural|enhanced/i.test(v.name)) || v.find(v => /en[-_]US/i.test(v.lang)) || v[0] || null;
  u.lang = 'en-US'; u.rate = rate;
  speechSynthesis.speak(u);
}
