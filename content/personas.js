// topics: mảng của từng người, không trùng nhau để không ai lặp chuyện của ai.
// was: mã cũ của nhân vật, để giữ lại cuộc chat đã lưu trên máy.
export const personas = [
  { id: 'aqua', was: 'mia', name: 'Aqua', role: 'Gia sư', about: 'Đời thường, tình cảm, truyện, đá quý', topics: ['daily', 'love', 'gem'], first: 'day-check', colors: ['#0d6e6d', '#17a398', '#5fd6c4', '#c9f5ec'] },
  { id: 'achiles', name: 'Achiles', role: 'Đồng nghiệp', about: 'Công việc, công nghệ, phim, sức khoẻ', topics: ['work', 'tech'], first: 'late-work', colors: ['#7d1238', '#c21d56', '#f0608f', '#ffd0de'] },
  { id: 'milo', name: 'Milo', role: 'Bạn thân', about: 'Game, thú cưng, du lịch, ăn uống', topics: ['game', 'pet', 'travel'], first: 'pets', colors: ['#9a5200', '#e08a00', '#ffb92e', '#ffe9b0'] },
];
// Chỉ lấy chủ đề bạn đang bật; nếu bạn tắt hết mảng của người này thì họ vẫn nói mảng của mình.
export const topicsFor = (p, enabled) => { const t = p.topics.filter(x => enabled.includes(x)); return t.length ? t : p.topics; };
