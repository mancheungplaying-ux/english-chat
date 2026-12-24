# English chat

App luyện tiếng Anh giao tiếp qua nhắn tin, dành cho điện thoại. Giao diện tiếng Việt.

- Bot nhắn tin ngắn, có "đang gõ...", nói tiếp mãi và tự chuyển chủ đề.
- Công tắc "Gợi ý câu trả lời": ba câu mẫu theo sắc thái thân mật, bình thường, lịch sự.
- Chạm vào tin để xem nghĩa, nghe đọc, lưu vào sổ câu.
- Hiện chạy hoàn toàn trên máy, không cần tài khoản, không dùng AI.

## Chạy thử

```bash
npm start
```

Mở http://localhost:8080. Kiểm thử logic và nội dung:

```bash
npm test
```

## Thêm nội dung

Đoạn chat nằm ở `content/beats.js`, viết tắt ở `content/phrases.js`. Cấu trúc được ghi ở đầu mỗi tệp; `npm test` sẽ báo nếu thiếu phần nào.
