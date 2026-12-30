# TDD Evidence — Quy tắc hủy lịch chưa bắt đầu

## Quy tắc & Tiêu chí chấp nhận

Quy tắc mới: chỉ hủy được lịch chưa bắt đầu.

1. **Tiêu chí 1:** Hủy lịch chưa bắt đầu thì được: mã `200`, lịch thành `"Đã hủy"`.
2. **Tiêu chí 2:** Hủy lịch đã qua thì bị từ chối: mã `409`, lịch vẫn `"Đã đặt"`.
3. **Tiêu chí 3:** Hủy lịch bắt đầu đúng lúc này cũng bị từ chối: mã `409`, lịch vẫn `"Đã đặt"`.

## Nhật ký thực hiện theo từng giai đoạn TDD

| Giai đoạn | Yêu cầu | Commit | Thay đổi | Kết quả `npm test` | Log / Ảnh |
| --- | --- | --- | --- | --- | --- |
| **Base** | Dự án mẫu ban đầu | `ceecc50` | `package.json`, `src/app.js`, `tests/booking.test.js`, `tests/helper.js` | `2 pass / 0 fail` | — |
| **1. RED** | Chỉ viết test vào `tests/cancel.test.js` dùng `tests/helper.js`, tên test ghi số tiêu chí, chưa sửa `src/` | `de53d18` | Thêm `tests/cancel.test.js` (6 test cho 3 tiêu chí) | `8 tests: 4 pass, 4 fail` (`200 !== 409`, exit `1`) | [red.log](./red.log) / [red.png](./red.png) |
| **2. GREEN** | Viết code vừa đủ trong `src/app.js` để cả bộ test qua, không sửa test | `7fcabd3` | Chặn hủy khi `${booking.date}T${booking.start} <= now()` trả `409` trong `src/app.js` | `8 tests: 8 pass, 0 fail` (exit `0`) | [green.log](./green.log) / [green.png](./green.png) |
| **3. REFACTOR** | Tách điều kiện "chưa bắt đầu" thành hàm rõ nghĩa, giữ nguyên hành vi và test | `6f4a4b9` | Tách hàm `hasNotStarted(booking, currentTime)` trong `src/app.js` | `8 tests: 8 pass, 0 fail` (exit `0`) | [refactor.log](./refactor.log) / [refactor.png](./refactor.png) |

## Đối chiếu tiêu chí với test trong `tests/cancel.test.js`

- **Tiêu chí 1 (2 test):** lịch chưa bắt đầu cùng ngày (`11:00–12:00` vs `10:00`) và ngày sau giờ nhỏ hơn (`2030-01-16 08:00–09:00`) -> `200`, trạng thái `"Đã hủy"`.
- **Tiêu chí 2 (3 test):** lịch đã qua cùng ngày (`08:00–09:00`), ngày trước giờ lớn hơn (`2030-01-14 14:00–15:00`), và lịch đã bắt đầu đang diễn ra (`09:30–10:30`) -> `409`, trạng thái giữ `"Đã đặt"`.
- **Tiêu chí 3 (1 test):** lịch bắt đầu đúng thời điểm hiện tại (`2030-01-15 10:00–11:00` === `NOW`) -> `409`, trạng thái giữ `"Đã đặt"`.
