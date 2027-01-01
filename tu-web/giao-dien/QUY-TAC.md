# Quy tắc giao diện, áp dụng cho mọi màn hình mới

Người chơi dặn: "nên đồng bộ giữa tất cả các giao diện trong game cho giống chủ đề đừng lạc quẻ nha".

**Chất liệu, chỉ dùng năm thứ này**
- Đồng cổ: viền, huy hiệu, nét hình. Ngọc xanh sẫm: việc chính, tiến độ. Đá xám: việc phụ. Chu sa đỏ: việc làm mất đồ. Lụa mực: nền bảng.
- Không dùng: khung bo tròn xám, nút viên thuốc, nút vàng lớn, ô xếp chồng, nhựa bóng, biểu tượng cảm xúc.

**Chữ**
- `var(--td)` (Charm): tên màn, tên mục, chữ trên nút, từ 17px trở lên. Charm nhìn nhỏ hơn chữ thường nên đừng để dưới 17px.
- Be Vietnam Pro: câu phải đọc, số liệu, nhãn nhỏ. Chữ thật ngắn.
- Màu: `--vang` tên và mục đang chọn, `--giay` chữ chính, `--khoi` chữ phụ. Màu phẩm chất giữ như cũ.

**Nút**
- Việc chính: `class="go"` hoặc `"big"`. Mỗi màn chỉ một nút ngọc nổi nhất.
- Việc phụ, đóng, quay lại: `"big alt"` hoặc `"btn"`. Nút nhỏ làm được ngay: `"btn hot"`.
- Mất đồ: thêm `nguy`, kèm hình nói đúng việc. Quay lại luôn là `hnl` ở góc trên trái.
- Nhận thưởng: chạm thẳng vào phần thưởng, chữ "Nhận" vàng với quầng sáng, không khung.
- Vùng bấm cao ít nhất 44px.

**Hình tròn có việc để làm**
- Dùng huy hiệu trong `img/tt-huy.webp` (5 cột, 4 hàng). Đặt `--x`, `--y` là cột và hàng:
  - Hàng 0: sen, mắt, cuộn thư, thiền, kiếm
  - Hàng 1: thiền 2, đỉnh, tháp, sổ chỉ khâu, núi và mặt trời
  - Hàng 2: trăng và tuần trăng, khóa, giọt ngọc, lệnh bài, hồ lô
  - Hàng 3: tranh cuộn, rương, hai người, trống (lồng hình nét `ic()` vào giữa), áo
- Vành ngoài là tiến độ. Làm được ngay thì sáng lên và có quầng vàng (`can`).

**Mục đang chọn**: chữ vàng, dưới có vệt sáng với một hạt ngọc. Không tô nền. Dùng `sw`, `tiers`, `cats`.

**Bảng**: `openSheet()` đã có sẵn nền lụa, viền đồng, đầu như ý. Mở đầu bằng `<h2>`. Danh sách dùng `srcs` hoặc `arts`, ngăn bằng vệt sáng mảnh. Cảnh lớn dùng `canh9()` với tranh thật phủ kín.

**Chuyển động**: chỉ `transform` và `opacity`, dưới 0,35 giây. Không thêm gì vào trong trận. Tôn trọng `prefers-reduced-motion`.

**Trước khi đẩy**: xem ở 390x844 và 375x664 (Safari còn khoảng đó). Màn thấp dùng ngưỡng `max-height:730px`. Không cuộn, không chữ đè nhau, đóng được mà không phải chọn, đặt cạnh màn Nhân vật thấy cùng một game.
