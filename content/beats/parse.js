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

// Bối cảnh Phản ứng:  # mã chủ-đề mức  /  ? bối cảnh  /  = người nhắn  /  > tin họ gửi | nghĩa  /  - 3 cách đáp  /  ! lưu ý
export function parseScenes(src) {
  const out = []; let s;
  src.split('\n').forEach((raw, n) => {
    const l = raw.trim(); if (!l) return; const k = l[0], v = l.slice(1).trim();
    if (k === '#') { const [id, topic, level] = v.split(' '); out.push(s = { id, topic, level: +level, sug: [] }); }
    else if (k === '?') s.context = v; else if (k === '=') s.who = v; else if (k === '!') s.note = v;
    else if (k === '>') s.say = msgs(v); else if (k === '-') s.sug.push(msgs(v)[0]);
    else throw new Error(`Dòng ${n + 1} không hiểu: ${l}`);
  });
  return out;
}
// Đoạn Xem A & B:  # mã chủ-đề mức Tên  /  ? bối cảnh  /  = vai A | vai B  /  A tin | nghĩa  /  B tin | nghĩa
export function parseDialogues(src) {
  const out = []; let d;
  src.split('\n').forEach((raw, n) => {
    const l = raw.trim(); if (!l) return; const k = l[0], v = l.slice(1).trim();
    if (k === '#') { const [id, topic, level, ...t] = v.split(' '); out.push(d = { id, topic, level: +level, title: t.join(' '), lines: [] }); }
    else if (k === '?') d.context = v; else if (k === '=') d.roles = msgs(v)[0];
    else if (k === 'A' || k === 'B') d.lines.push([k, ...msgs(v)[0]]);
    else throw new Error(`Dòng ${n + 1} không hiểu: ${l}`);
  });
  return out;
}
