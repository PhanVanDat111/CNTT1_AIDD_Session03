## N3. Hàm so với bản lưu

- Mức AI: AI-0 (tự viết hàm; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: bản lưu và lệnh so từng dòng, bước giữ nguyên kết quả (Lesson 03); mảng, chuỗi trong JavaScript

**Bối cảnh.** Lệnh `node src/app.js 2026-12-11 | diff ban_luu.txt -` chỉ chạy đúng trong Git Bash; trên PowerShell, `diff` là lệnh khác và `>` ghi tệp kiểu khác. Nam muốn một hàm JavaScript so báo cáo với bản lưu, ra cùng kết quả ở mọi máy. Bản lưu ghi trên Windows có thể có `\r\n` hoặc ký tự BOM ở đầu.

**Yêu cầu.** Viết `compareReport(saved, current)` trong `starter/script.js`. Trước khi so: bỏ BOM ở đầu chuỗi, đổi `\r\n` thành `\n`, bỏ các dòng trống ở cuối. Trả về:

- `same`: hai bản giống hệt từng dòng, đúng thứ tự.
- `firstDiff`: số thứ tự (đếm từ 1) của dòng đầu tiên khác nhau, kể cả khi một bản hết dòng trước; giống hệt thì `null`.
- `missing`: các dòng của bản lưu không còn trong bản mới, theo thứ tự bản lưu; dòng lặp tính đủ số lần.
- `extra`: các dòng của bản mới không có trong bản lưu, theo thứ tự bản mới; dòng lặp tính đủ số lần.

**Đầu vào.** `starter/script.js` (mẫu `savedSample`, `currentSample`, khung hàm).

**Đầu ra.** Ví dụ với hai mẫu:

| Khóa | Giá trị |
|---|---|
| `same` | `false` |
| `firstDiff` | `8` |
| `missing` | `['- Bình: 0', '- Hà: 0']` |
| `extra` | `[]` |

**Tự kiểm.** Trong thư mục `N3`, chạy `node kiem_tra.js`.
