# Lắp giao diện Tu Tiên

Một lớp giao diện chung phủ lên mọi màn: huy hiệu đồng cổ khảm ngọc, nút thẻ ngọc viền đồng, chữ thư pháp, bảng lụa mực có núi, nút nguy hiểm màu chu sa. Không sửa dòng nào trong `main.js`, `style.css`, `giao-dien.css`.

1. Từ thư mục gốc: `python -X utf8 tu-web/giao-dien/lap.py`
2. Mở game xem qua các màn, ghi số bản mới, cập nhật `game/anh.json` bằng cách đẩy như thường, rồi đẩy.
3. Ghi "Mục 20: xong, bản ..." vào `game/DA-SUA.md`.

`lap.py` chép `tu-tien.css`, `tu-tien.js` vào `game/`, bốn ảnh `tt-*.webp` vào `game/img/`, thêm hai dòng vào `index.html` (sau `giao-dien.css` và sau `main.js`) và mở hai file mới trong `.gitignore`. Chạy lại không bị thêm trùng. Muốn gỡ: thêm chữ `go` ở cuối lệnh.

Đã thử trên bản sao của bản 49 và 50: bộ đầu xem khoảng 55 màn ở cỡ 390x844; bộ hoa văn mới xem lại 28 màn ở 390x844 và 8 màn ở 375x667. Chưa thử trên iPhone thật và chưa đo fps.

Ảnh so sánh nằm trong `xem/`. Sửa giao diện thì sửa `cong-cu/tu-tien.src.css` rồi chạy `python dung.py` trong `cong-cu/` (cần Pillow), sau đó chạy lại `lap.py`. Đừng sửa thẳng `game/tu-tien.css`, lần lắp sau sẽ bị chép đè.

Quy tắc cho màn hình mới: `QUY-TAC.md`.
