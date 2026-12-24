// Việc đã luyện, lưu trên máy. Thiếu trường nào thì coi như chưa có.
import { get, set } from './store.js';
import { dayKey, nudgeLevel } from './logic.js';
export async function openProgress() {
  const d = { scenes: {}, ab: {}, days: {}, level: 1.5, own: 0, asked: 0, ...await get('progress', {}) };
  const save = () => set('progress', structuredClone(d)).catch(() => {});
  const today = () => d.days[dayKey()] || {};
  return {
    data: d, save, today,
    done(kind, id) { d[kind][id] = Date.now(); return save(); },
    add(kind) { const k = dayKey(), t = { ...d.days[k] }; t[kind] = (t[kind] || 0) + 1; d.days[k] = t; save(); return t[kind]; },
    // Trả về true khi nên đề nghị tắt gợi ý: 8 câu tự viết liền, và tuần này chưa hỏi.
    turn(info) {
      d.level = nudgeLevel(d.level, info);
      const own = info.hints && nudgeLevel(2, info) > 2; d.own = own ? d.own + 1 : 0;
      const ask = d.own >= 8 && Date.now() - d.asked > 7 * 864e5; if (ask) { d.own = 0; d.asked = Date.now(); }
      save(); return ask;
    },
  };
}
// Món chưa làm trước, rồi tới món làm lâu nhất. Không chọn lại món vừa xong.
export function nextOf(list, seen, enabled, last, rnd = Math.random, level) {
  let pool = list.filter(x => enabled.includes(x.topic)); if (pool.length < 2) pool = list;
  pool = pool.filter(x => x.id !== last);
  const fresh = pool.filter(x => !seen[x.id]);
  if (fresh.length) return weighted(fresh, level, rnd);
  return pool.reduce((a, b) => (seen[b.id] < seen[a.id] ? b : a));
}
// Chọn ngẫu nhiên, món gần mức của bạn dễ được chọn hơn nhưng không loại hẳn món khác.
export function weighted(list, level, rnd = Math.random) {
  const w = list.map(x => level ? 1 / (1 + 3 * (x.level - level) ** 2) : 1); let r = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) if ((r -= w[i]) <= 0) return list[i];
  return list.at(-1);
}
