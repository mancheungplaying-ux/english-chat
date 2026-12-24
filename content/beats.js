import aqua from './beats/aqua.js';
import achiles from './beats/achiles.js';
import milo from './beats/milo.js';
export const topics = {
  work: 'Văn phòng & quản lý', daily: 'Đời thường', travel: 'Du lịch & ẩm thực', game: 'Trò chơi điện tử',
  pet: 'Thú cưng', love: 'Tình cảm & tiểu thuyết', gem: 'Kim cương & đá quý', tech: 'Công nghệ, phim, sức khoẻ',
};
export const beats = [...aqua, ...achiles, ...milo];
