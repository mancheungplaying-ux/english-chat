// Việc đã luyện, lưu trên máy. Thiếu trường nào thì coi như chưa có.
import { get, set } from './store.js';
export async function openProgress() {
  const d = { scenes: {}, ab: {}, ...await get('progress', {}) };
  const save = () => set('progress', structuredClone(d)).catch(() => {});
  return { data: d, save, done(kind, id) { d[kind][id] = Date.now(); return save(); } };
}
// Món chưa làm trước, rồi tới món làm lâu nhất. Không chọn lại món vừa xong.
export function nextOf(list, seen, enabled, last, rnd = Math.random) {
  let pool = list.filter(x => enabled.includes(x.topic)); if (pool.length < 2) pool = list;
  pool = pool.filter(x => x.id !== last);
  const fresh = pool.filter(x => !seen[x.id]);
  if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)];
  return pool.reduce((a, b) => (seen[b.id] < seen[a.id] ? b : a));
}
