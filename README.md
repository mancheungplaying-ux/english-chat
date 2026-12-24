# English chat

App luyện tiếng Anh giao tiếp qua nhắn tin, dành cho điện thoại. Giao diện tiếng Việt.

- Ba nhân vật: Aqua (gia sư), Achiles (đồng nghiệp), Milo (bạn thân), mỗi người một mảng chủ đề.
- Bot nhắn tin ngắn, có "đang gõ...", nói tiếp mãi và tự chuyển chủ đề.
- Công tắc "Gợi ý câu trả lời": ba câu mẫu theo sắc thái thân mật, bình thường, lịch sự.
- Chạm vào tin để xem nghĩa, nghe đọc, lưu vào sổ câu.
- Hiện chạy hoàn toàn trên máy, không cần tài khoản, không dùng AI.

## Dùng trên iPhone

Mở https://mancheungplaying-ux.github.io/english-chat/ bằng Safari, bấm Chia sẻ rồi chọn "Thêm vào MH chính". Nên cài trước khi học, vì Safari và app đã cài lưu dữ liệu tách nhau.

## Chạy thử

```bash
npm start
```

Mở http://localhost:8080. Kiểm thử logic và nội dung:

```bash
npm test
```

## Giao diện

Màu, bo góc và ba giao diện (Sáng, Dịu mắt, Tối) nằm ở đầu `styles.css`. Phông Be Vietnam Pro và Plus Jakarta Sans (giấy phép OFL), biểu tượng Material Symbols (Apache 2.0).

## Thêm nội dung

Đoạn chat nằm ở `content/beats.js`, viết tắt ở `content/phrases.js`. Cấu trúc được ghi ở đầu mỗi tệp; `npm test` sẽ báo nếu thiếu phần nào.
