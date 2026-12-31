# Danh sách file bên web gửi

Đợt mới nằm trên cùng. Mỗi dòng: file, dùng vào đâu.

## Truyện riêng của Nam Cung Uyển (gửi dần)

Tiến độ: 33/45 cảnh có giọng, 97 câu (cập nhật 2026-12-31 23:37 giờ Việt Nam). Cảnh: 101d, 102d, 103d, 104d, 105d, 106d, 107d, 108d, 110d, 201d, 202d, 203d, 204d, 205d, 206d, 207d, 209d, 301d, 302d, 303d, 304d, 306d, 307d, 403d, 401d, 402d, 404d, 406d, 501d, 504d, 508d, 701d, 603d

- `truyen/nam-cung-uyen/story-nu.js`: lời tiếng Việt, đủ 45 cảnh
- `truyen/nam-cung-uyen/am/truyen-nu.json` và `truyen-nu-<vùng>.mp3`: giọng tiếng Trung, thêm dần. Cảnh chưa có giọng vẫn hiện chữ
- Lắp: từ thư mục gốc chạy `python -X utf8 tu-web/truyen/nam-cung-uyen/lap.py`. Mỗi lần có giọng mới thì `git pull` rồi chạy lại. Đã chạy thử với `game/` hiện tại
- Nhớ mở thêm `!/game/story-nu.js` trong `.gitignore`, nếu không trang chơi sẽ thiếu file này
- Chi tiết: `truyen/nam-cung-uyen/HUONG-DAN.md`

## 2026-12-31, đợt 3: Hàn Lập cầm cung và quạt ở sảnh

- `anh/vu-khi/nv0w1.webp` (cung), `nv0w3.webp` (quạt): ảnh sảnh theo hệ vũ khí
- `anh/trang-phuc/nvk0w1.webp`, `nvk0w3.webp`: cung và quạt để ghép vào tay khi mặc trang phục
- Lắp: chép 4 file `.webp` vào `game/img/`, rồi từ thư mục gốc chạy `python -X utf8 tu-web/anh/trang-phuc/va-ghep.py game/dan.js`
- Đã chạy thử trên bản sao `game/` ở repo: không cần sửa tay, cả hai ảnh sảnh và trang phục Hồng Liên, Dạ Hành đều cầm đúng vũ khí. Chưa thử trong trận
- Trong trận, `than.js` chưa có thân `nv0w1`, `nv0w3` nên game vẫn dùng thân `nv0`. Muốn đúng áo thì đóng gói lại bằng `than.py` trên laptop

## 2026-12-31, đợt 2: cung và quạt của Hàn Lập trong trận

- `anh/vu-khi-tran/vk-hl-cung.webp`, `vk-hl-quat.webp`: vũ khí rời, nền trong suốt. Trong `than.js` là hai ô còn thiếu `v01` (cung) và `v03` (quạt)
- `anh/vu-khi-tran/vu-khi.json`: `size` cỡ ảnh, `grip` điểm tay cầm (điểm ảnh), `points` hướng mũi như các vũ khí trước

## 2026-12-31, đợt 1: rương, vật liệu, đồ thường, thẻ

Làm nhanh: chép đè 3 file trong `anh/ghep-san/` vào `game/img/`, cùng cách xếp ô như file đang có, không phải sửa code.

- `anh/ghep-san/ruong.webp` thay `game/img/ruong.webp`: 4 cột phẩm chất, hàng trên đóng, hàng dưới mở
- `anh/ghep-san/mats.webp` thay `game/img/mats.webp`: linh thạch, linh thảo, đan, lệnh, trứng, sách
- `anh/ghep-san/card.webp` thay `game/img/card.webp`: chỉ đổi ô 14 (Băng Phong Thiên Lý), trước đây dùng tạm ảnh Băng hoàn

Ảnh rời, nền trong suốt, để dùng ở cỡ lớn hơn:

- `anh/ruong/vat-ruong-<1 đến 4>[-mo].webp`: rương theo phẩm chất, `-mo` là đã mở
- `anh/vat-lieu/nl-*.webp`: sáu vật liệu ở trên
- `anh/vat-lieu/vat-tao.webp`: quả táo, vật nhặt hồi máu trong trận
- `anh/trang-bi/do-<kiem|cung|thuong|quat|ao|mu|giay|boi>-thuong.webp`: đồ kiểu thường, thay icon vẽ tay trong túi đồ
- `anh/the/the-bang-2.webp`: Băng Phong Thiên Lý bản lớn (nền kín)
- `anh/the/the-van-kiem.webp`: Vạn Kiếm dạng dọc (nền kín), chưa có chỗ dùng cố định

Trang phục Hồng Liên (cả hai), Dạ Hành (Hàn Lập), Thanh Loan (Nam Cung Uyển) và vũ khí đi kèm đã có sẵn trong `game/img/`, nên không gửi lại.
