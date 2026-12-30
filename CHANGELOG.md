# Changelog

## [0.1.0] - 2026-12-30

- Chỉ cho phép hủy lịch chưa bắt đầu; lịch đã qua hoặc bắt đầu đúng lúc này trả 409 và giữ trạng thái "Đã đặt".
- Tách điều kiện "chưa bắt đầu" thành hàm `hasNotStarted`.
- Thêm test cho hủy lịch tương lai, đã qua, và bắt đầu đúng lúc này.
