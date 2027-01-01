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

**Chỗ đứng: không ghim số theo một máy**
Người chơi dặn (11:58, 01/01/2027): "bạn phải tự scale theo màn hình chứ, hardcode hoài".
- Mọi chỗ đứng lấy từ một số đo chung trong `san.js`. Trong JS: `Ve.san.o` (`W`, `H` cỡ thật; `T`, `B` mép trên và dưới của vùng trống; `h` chiều cao vùng trống). Trong CSS: `--tren`, `--duoi`, `--h`, `--H`. Không tự đọc `innerHeight`, `100vh`: mở từ màn hình chính iPhone thì số đó hụt đúng phần tai thỏ.
- Không đặt gì ngoài khoảng `T` tới `B`. Không có gì nằm dưới thanh dưới.
- Nhãn đi theo vật: tính từ chân vật, không đặt riêng. Nhãn không chạm vật khác, không chạm nhãn khác.
- Vật vẽ trên canvas thì thêm khung của nó vào `Ve.san.vat` để máy dò thấy.
- Chật thì thu nhỏ vật theo `h`, không xếp chồng.

**Trước mỗi lần đẩy**: `node tu-web/giao-dien/cong-cu/soat.js` phải in "Sạch hết". Lệnh mở mọi màn ở mười cỡ máy, từ 375x553 tới 820x1180, gồm cả hai cỡ mở từ màn hình chính iPhone, mất khoảng một phút. Màn mới thì thêm một dòng vào bảng `M` trong file đó. Máy dò không thấy nhân vật và vũ khí vẽ trên canvas, nên vẫn xem bằng mắt: thêm `--anh thu-muc` để lấy ảnh. Không cuộn, đóng được mà không phải chọn, đặt cạnh màn Nhân vật thấy cùng một game.
