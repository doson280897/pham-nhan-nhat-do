# Truyện riêng cho Nam Cung Uyển

Gói này dành cho game "Phàm Nhân Nhặt Đồ" (thư mục `game/`). Khi người chơi chọn Nam Cung Uyển, game kể chuyện của nàng thay vì chuyện của Hàn Lập. Chọn Hàn Lập thì không có gì đổi.

## Trong gói có gì
- `story-nu.js`: lời tiếng Việt của 45 cảnh, đủ 8 vùng
- `am/truyen-nu.json`, `am/truyen-nu-1.mp3` tới `truyen-nu-8.mp3`: giọng đọc tiếng Trung, cùng kiểu với `am/truyen.json` và `truyen-1.mp3`. Giọng được đưa vào dần theo từng nhóm cảnh. Cảnh nào chưa có trong `truyen-nu.json` thì game vẫn hiện chữ, chỉ là chưa có tiếng; khi gói có bản mới thì chép lại cả thư mục `am/` (json và mp3 phải đi cùng một lần)
- `lap.py`: tự lắp vào game
- `tranh-can-them.md`: ba tranh nên vẽ thêm (không có cũng chạy bình thường)

## Lắp tự động
Chạy từ thư mục gốc của repo:
```
python -X utf8 tu-web/truyen/nam-cung-uyen/lap.py
```
Nó chép các file của gói vào `game/`, không đè file nào của game, và sửa 5 chỗ nhỏ trong mã. Gói có thêm giọng thì chạy lại đúng lệnh này. Nếu mã đã đổi nên không tìm thấy một chỗ nào đó, nó không ghi gì cả và in ra chỗ ấy để sửa tay.

## Lắp bằng tay
1. Chép `story-nu.js` vào `game/`, chép mọi file trong `am/` vào `game/am/`.
2. `index.html`: ngay sau dòng nạp `story.js`, thêm `<script src="story-nu.js"></script>`.
3. `main.js`, hàm `tales` (chọn cảnh cho đợt sắp tới): trước `.filter(k => !st.seen.includes(k))` thêm `.map(k => T.cua(k, st.hero))`.
4. `main.js`, hàm `talesSheet` (màn xem lại Cốt truyện): đổi `a.map(k => [k, n, st.seen.includes(k)])` thành `a.map(k => T.cua(k, st.hero)).map(k => [k, n, st.seen.includes(k)])`. Ở bản cũ của `main.js`, chỗ này viết là `a.filter(k => st.seen.includes(k))`, khi đó đổi thành `a.map(k => T.cua(k, st.hero)).filter(k => st.seen.includes(k))`.
5. `loi.js`, hàm `tale`: nạp cả hai mục lục rồi gộp lại, thay `fetch('am/truyen.json').then(r => r.json())` bằng
   `Promise.all(['am/truyen.json', 'am/truyen-nu.json'].map(f => fetch(f).then(r => r.json()))).then(a => Object.assign({}, ...a))`.
6. `loi.js`, hàm `bagOf`: thay `'truyen-' + k[0] + '.mp3'` bằng `'truyen-' + (k[3] === 'd' ? 'nu-' : '') + k[0] + '.mp3'`.

## Cách nó hoạt động
- Mã cảnh giữ nguyên số, chỉ đổi đuôi `c` thành `d`: `101c` là của Hàn Lập, `101d` là của nàng. `T.cua(mã, nhân vật)` chọn đúng bản. Bảng `at` trong `story.js` không phải sửa.
- 8 cảnh hợp cả hai người nên dùng chung, không có bản `d`: 305c, 502c, 503c, 506c, 602c, 604c, 707c, 802c.
- Cảnh đã xem được nhớ riêng cho từng người. Người đã chơi bằng Hàn Lập rồi đổi sang nàng sẽ được xem truyện của nàng từ đầu. `logic.js` đã nhận sẵn đuôi `d`, không cần sửa; danh sách đã xem tối đa 99 mục, hai bộ cộng lại là 98, nên thêm cảnh mới thì nâng số đó lên (hàm `clean`, dòng `s.seen`).
- Mỗi dòng trong `truyen-nu.json` là `[vị trí bắt đầu, số byte, số giây]` trong file mp3 của vùng. Số file mp3 là chữ số đầu của mã cảnh. Sửa lời trong `story-nu.js` thì giọng câu đó phải thu lại.

## Thử
Mở game, bánh răng, đổi nhân vật sang Nam Cung Uyển, vào Thiên Nam. Cảnh đầu phải là "Yểm Nguyệt Tông, Thiên Nam...". Xem lại ở mục Cốt truyện.

## Đưa lên trang chơi
Khi đủ giọng, tải lên 10 file mới (`story-nu.js`, `am/truyen-nu.json`, 8 mp3) cùng ba file đã sửa: `index.html`, `main.js`, `loi.js`.

## Mạch truyện, để ai viết tiếp giữ cho khớp
Nàng là trưởng lão Kết Đan của Yểm Nguyệt Tông. Luân Hồi Công làm tu vi tan sạch, nên nàng khởi đầu lại từ phàm nhân, đúng như người chơi. Trên đường xuống núi nàng nhiều lần đi ngang đời Hàn Lập mà không biết tên hắn, tới Huyết Sắc Cấm Địa mới gặp. Ở cảnh 209d nàng lén bỏ vào tay áo hắn một chiếc vòng nhỏ tách từ Chu Tước Hoàn. Từ đó, khi nàng bị giam (Loạn Tinh Hải) và khi ngủ trong quan băng (từ 406d tới 608d), thần hồn nàng theo chiếc vòng đi cùng hắn, và chỉ Ngân Nguyệt nghe được nàng nói. Tới 608d mới lộ ra là hắn vẫn đoán được.
Phần bị giam, ép gả, trúng Phong Hồn Chú, tự phong trong băng và lễ kết đạo lữ là theo nguyên tác. Chiếc vòng nhỏ và chuyến đi bằng thần hồn là phần tự viết, để nàng có mặt ở những vùng mà trong truyện gốc nàng đang ngủ.
