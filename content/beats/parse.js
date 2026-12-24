// Cách viết một đoạn chat, mỗi dòng một ý:
//   # mã chủ-đề mức(1-3)
//   ~ mã-đoạn-hoặc-chủ-đề: câu dẫn khi vừa nói chuyện đó xong (không bắt buộc)
//   > bot nhắn | nghĩa / tin tiếp theo | nghĩa      (mở một lượt mới)
//   - gợi ý | nghĩa #ý       (3 dòng: thân mật, bình thường, lịch sự; không ghi #ý thì là "any")
//   @ ý: bot đáp | nghĩa     ("any" luôn phải có)
//   < bot trả lời khi bị hỏi ngược | nghĩa
const msgs = s => s.split(' / ').map(m => m.split(' | ').map(x => x.trim()));
export function parse(src) {
  const out = []; let b, t;
  src.split('\n').forEach((raw, n) => {
    const l = raw.trim(); if (!l) return;
    const k = l[0], v = l.slice(1).trim(), at = v.indexOf(':');
    if (k === '#') { const [id, topic, level] = v.split(' '); out.push(b = { id, topic, level: +level, hook: {}, turns: [] }); }
    else if (k === '~') b.hook[v.slice(0, at)] = msgs(v.slice(at + 1));
    else if (k === '>') b.turns.push(t = { say: msgs(v), sug: [], on: {} });
    else if (k === '-') { const [, text, tag] = v.match(/^(.*?)(?: #([a-z]+))?$/); t.sug.push([...msgs(text)[0], tag || 'any']); }
    else if (k === '@') t.on[v.slice(0, at)] = msgs(v.slice(at + 1));
    else if (k === '<') t.me = msgs(v);
    else throw new Error(`Dòng ${n + 1} không hiểu: ${l}`);
  });
  return out;
}
