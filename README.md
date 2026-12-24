# English chat

App luyện tiếng Anh giao tiếp qua nhắn tin, dành cho điện thoại. Giao diện tiếng Việt.

- Ba nhân vật: Aqua (gia sư), Achiles (đồng nghiệp), Milo (bạn thân), mỗi người một mảng chủ đề.
- Bot nhắn tin ngắn, có "đang gõ...", nói tiếp mãi và tự chuyển chủ đề.
- Mục Hôm nay: ôn câu, nhắn tin, phản ứng, gọn trong 10–20 phút, có chuỗi ngày học.
- Phản ứng (80 bối cảnh) và Xem A & B (20 đoạn, vào vai được).
- Sổ câu có lịch ôn giãn cách; độ khó của đoạn chat tự điều chỉnh theo cách bạn trả lời.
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

- `content/beats/aqua.js`, `achiles.js`, `milo.js`: các đoạn chat của từng người, viết bằng chữ thường. Cách viết nằm ở đầu `content/beats/parse.js`.
- `content/scenes.js` (Phản ứng) và `content/dialogues.js` (Xem A & B).
- `content/voices.js`: giọng riêng, câu đệm, câu chuyển chuyện và vài chi tiết cố định của mỗi người.
- `content/phrases.js`: cụm viết tắt và câu đời thường.

Đừng đổi mã (`# mã`) hay bớt lượt của đoạn đã đăng, vì cuộc chat đang dở lưu theo mã và số lượt. Chạy `npm test` để kiểm tra đủ phần, đủ nghĩa và không trùng.
