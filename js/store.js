// Lưu trên máy bằng IndexedDB. Nếu trình duyệt chặn thì chạy tạm trong bộ nhớ và báo cho người dùng.
const mem = new Map();
export let persistent = true;
let ready;
function open() {
  return ready ||= new Promise(done => {
    try {
      const r = indexedDB.open('english-app', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => done(r.result);
      r.onerror = r.onblocked = () => { persistent = false; done(null); };
    } catch { persistent = false; done(null); }
  });
}
const run = async (mode, fn) => {
  const db = await open(); if (!db) return;
  return new Promise((ok, no) => { const tx = db.transaction('kv', mode), q = fn(tx.objectStore('kv')); tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => no(tx.error); });
};
export const get = async (k, dflt) => { const v = await run('readonly', s => s.get(k)); return v ?? mem.get(k) ?? dflt; };
export const set = async (k, v) => { mem.set(k, v); await run('readwrite', s => s.put(v, k)); };
export const clear = async () => { mem.clear(); await run('readwrite', s => s.clear()); };
