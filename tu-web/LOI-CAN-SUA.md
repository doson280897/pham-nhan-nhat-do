# LAPTOP DỪNG LẠI (16:23, 01/01/2027, người chơi yêu cầu)

Người chơi nhắn lúc 16:23: "thôi yêu cầu stop máy local, tắt máy đi" và "đừng chơi với máy local nữa". Laptop đọc tới đây thì làm đúng năm bước, rồi nghỉ:

1. Dừng việc đang làm, bỏ phần chơi thử.
2. Chỉ đẩy phần đã xong và đã thử. Phần dở thì bỏ, đừng đẩy.
3. Viết vài dòng bàn giao ở đầu `game/DA-SUA.md`: đang dở gì, cần lưu ý gì.
4. Tắt lịch chạy mỗi tiếng của laptop.
5. Tắt máy, như người chơi đã dặn ở laptop.

**Từ giờ bên web giữ mã trong `game/`.** Mọi việc trong danh sách dưới đây là của bên web. Laptop đừng nhận thêm việc nào.

# Lỗi cần sửa

Lỗi người chơi báo, bên web ghi lại cho laptop sửa. Giờ Việt Nam. Làm theo thứ tự trong file từ trên xuống; số mục chỉ để gọi tên, không phải thứ tự.

- Laptop sửa xong thì ghi vào `game/DA-SUA.md`: số mục, đã sửa gì, ở bản nào (số trong `game/ban.js`). Không cần sửa file này.
- Bên web khoảng mỗi tiếng xem có bản mới không, có thì chơi thử rồi ghi "Bên web kiểm" ngay dưới mục: đạt, hoặc chưa đạt vì sao. Mục ghi chưa đạt thì làm lại trước khi sang mục mới.
- `.gitignore` đang chặn `game/DA-SUA.md`. Thêm dòng `!/game/DA-SUA.md` để file này lên được GitHub.
- Số dòng dưới đây tính theo bản 46, có thể lệch khi code đổi. Tìm theo tên trong dấu `` ` `` thì chắc hơn.
- **Ai đang giữ mã.** Bình thường laptop sửa `game/`, bên web thử. Nếu 60 phút laptop không đẩy gì dưới `game/` mà danh sách còn việc, bên web được sửa thay (người chơi nhờ, 09:51 ngày 01/01/2027: "tự mần đi tôi k vào local được"). Bên nào nhận thay thì ghi ngay dưới dòng này "Bên web đang sửa mục ... từ ..." và đẩy lên trước khi sửa. Laptop thấy dòng đó thì bỏ qua các mục ấy, làm mục khác, hoặc đợi. Laptop đẩy lại thì bên web làm nốt mục dở, xóa dòng và trả mã.

## VIỆC CỦA BÊN WEB (laptop không làm nữa)

Bên web đang làm từ trên xuống, từ 16:25 ngày 01/01/2027.

1. **Mục 40, lỗi người chơi gặp, một dòng:** mốc cuối Kết giao không ai đạt được.
2. **Hình mới trên Drive** (thư mục `anh`, lấy lại theo tên, chỉ dùng khung chạy khi có file, không có thì giữ hình đứng):
   - **Bên web kiểm ở bản 85: cây, đá, cỏ bảy vùng và ba quái (rắn biển, cóc lửa, sư tử đá) đạt.** Vào đủ bảy vùng, không lỗi, quái không còn mảng đất dưới chân.
   - Vẽ lại, bỏ mảng đất dưới chân, TÊN CŨ: `hs-trum-vkl`, `ml-trum-dtt`, `tm-trum-mth`, `dt-trum-su`, `cn-trum-tst`. Mới: `tn-trum-loi`. Xong thêm: `lt-trum-chu`, `tc-trum-bp`. Ở bản 84, màn Đại yêu đang lộ mảng đất dưới chân Ngân Sí Dạ Xoa.
   - Quái bước đi: `<quái>-chay-1.png`, `-chay-2.png`, cùng khung và chân với `<quái>.png`. Lúc đi thì đổi lần lượt `<quái>`, `-chay-1`, `<quái>`, `-chay-2`, mỗi khung khoảng 130 mili giây. Có rồi: `tn-quai-tac`, `tn-quai-soi`. Tối nay thêm 24 loại và 6 trùm. Hồn, rắn, cóc, cua, nhện (`lt-quai-cua`, `hs-quai-trung` và loại 2) không có, giữ hình đứng.
   - Đồng hành chạy: `dh-<x>-chay-1..4.png`, cùng khung với `dh-<x>-tran.png`. Có rồi: `dh-mong`, `dh-ngan`. 26 người còn lại khoảng 16:20 tới 17:40.
   - Tranh truyện cũ vẽ lại. **Bên web so ở bản 90: 14 tấm đã lên đúng bản mới, tám trùm và màn Đại yêu đạt, hết mảng đất.** Chưa lắp: `306c`, `307c`, `404c`, `406c`, `608c`, và `209c` bản vẽ lại lần hai (đã soi, mảng xám hết rồi, dùng được). Còn đang vẽ: `506c 604c 610c 803c 102d 102c 105d 110d`.
   - 21 vật nhìn từ trên cho bảy vùng, phần nào chưa lắp. Khôi lỗi mới: `khoi-loi-ho`, `khoi-loi-cung`.
3. **Mục 30 phần B:** vẽ nền nhẹ hơn mà hình không đổi.
4. Các mục còn mở ở dưới.

## 40. Mốc cuối "Kết giao" không ai đạt được

Người chơi chiêu mộ rất nhiều mà chỉ có 27 đồng hành. Đúng luật: Trương Thiết biến thành Khúc Hồn, có người này thì thôi người kia, nên nhiều nhất là 27. Nhưng thành tựu `ban` trong `TTUU` của `logic.js` lại đặt mốc cuối là 28.

Sửa: `at: [1, 5, 12, 20, 27]`. Đã tìm khắp `logic.js` và `main.js`, không chỗ nào khác đếm tới 28 đồng hành, Sổ sưu tập không có trang đồng hành.

**Đạt khi:** bản lưu đủ 27 người nhận được quà mốc cuối, bản lưu cũ đã nhận bốn mốc trước vẫn giữ nguyên.

## 39. Túi đầy thì mất món thưởng Đại yêu

**Bên web kiểm ở bản 88: đạt.** Túi 60/60, thắng bốn lần ở bốn bản lưu, lần nào món dấu tuần cũng còn. Máu mới, 32 trận né: Kết Đan thắng 13, Nguyên Anh thắng 10, đứng yên 0 trên 16. Giữ số này.

Kiểm ở bản 84: bản lưu cuối Nguyên Anh, túi 60/60, hạ Đại yêu lần đầu trong tuần. Bốn lần thắng thì ba lần món Pháp bảo dấu tuần biến mất, chỉ còn mấy trăm linh thạch. `addItem()` khi túi đầy bỏ món yếu nhất, mà món thưởng không có bộ nên bị coi là yếu nhất. Người chơi lâu thì túi gần như luôn đầy, lại đã tính là nhận thưởng tuần này rồi.

Trong `addItem()`: `const v = x => x.x || x.tu ? 99 : ...`. Xem luôn các chỗ tự bán, "Nâng nhanh hết", ghép và dung luyện có ăn mất món `tu` không.

**Đạt khi:** túi đầy, thắng mười lần ở mười tuần khác nhau, lần nào món dấu tuần cũng còn trong túi hoặc trên người.

**Máu trùm hơi quá tay.** Đo 32 trận né và 8 trận đứng yên, bản lưu cả bốn hệ:

| | né thắng | đứng yên thắng |
|---|---|---|
| Kết Đan 42 / 50 / 58 / 66 triệu (bản 84 là 66) | 22 / 9 / 5 / 1 | 0 |
| Nguyên Anh 200 / 230 / 270 triệu (bản 84 là 270) | 20 / 8 / 4 | 0 |
| Hóa Thần 830 triệu, 20 trận | 9 trên 20 | 0 trên 10 |

Laptop đo ra dễ hơn vì bản lưu khác. Lấy khoảng giữa: **Kết Đan `4,6e7`, Nguyên Anh `2,15e8`**, Hóa Thần giữ nguyên. Luật đứng yên đau gấp 1,8 lần có tác dụng, giữ lại.

## 34. Màn đồng hành ra trận nhìn lỏ (13:53, 01/01/2027)

**Xong ở bản 75, bên web lắp.**

Người chơi: "có cần phải làm lại giao diện các đồng hành ra trận k, hiện tại nhìn nó cứ lỏ lỏ, tôi nghĩ nên chỉnh lại sao cho đẹp xíu".

**Làm**, từ thư mục gốc, lắp luôn mục 31:
```
python -X utf8 tu-web/giao-dien/va-san.py
python -X utf8 tu-web/giao-dien/va-muc-31.py
python -X utf8 tu-web/giao-dien/va-muc-34.py
python -X utf8 tu-web/giao-dien/lap.py
node tu-web/giao-dien/cong-cu/soat.js
```
Dòng cuối phải ra "Sạch hết". Ảnh trước và sau: `tu-web/giao-dien/xem/doi-truoc-sau.jpg`.

- Sáu người đứng chung một bức tranh, to gấp đôi, hai hàng, chân tan vào sương. Bỏ vòng trận lớn và nền sàn mờ.
- Ô trống là bóng người bằng sương có dấu cộng, ô khóa là bóng tối có ổ khóa và tên cảnh giới.
- Bảng chọn người và bảng chọn chỗ: ảnh nửa người thay mặt nhỏ viền tia chói.
- File mới `game/doi-hinh.js` (script tự chép, tự thêm vào `index.html` và `.gitignore`). Không thêm ảnh mới.

## 35. Đồng hành trong trận nhìn như trẻ con (14:00, 01/01/2027)

**Xong ở bản 75, bên web lắp.**

Đi cùng mục 34, người chơi muốn đồng hành ra trận đẹp hơn. Làm: `python -X utf8 tu-web/giao-dien/va-muc-35.py`. Ảnh: `tu-web/giao-dien/xem/tran-truoc-sau.jpg`.

- Cao thêm một phần ba, nhân vật chính vẫn to nhất. Đội hình giãn ra, ít chen nhau.
- Kiếm dưới chân và quầng sáng nhạt lại, vẫn còn đủ.
- Vòng lửa vẽ hết trên mặt đất, không phủ lên người.
- Quái đứng ngay sau lưng ai thì người đó mờ đi một nửa cho thấy quái. Rương vẫn vẽ trên cùng.
- Tốc độ khung đo trên máy thử: trước 27,6, sau 27,9 khung mỗi giây, coi như không đổi.
- Muốn về như cũ: đổi `.56` thành `.42` trong `manSp(...)`.

## 31. Giao diện dịu mắt, khung máy tính, lời thoại đè chữ (13:35, 01/01/2027)

Người chơi dặn: "giao diện đừng rối mắt quá nha", "chơi trên web máy tính thì vẫn phải canh giới hạn chiều cao từ đó suy ra bề ngang, chứ đừng có chà bá nhé".

**Làm**, từ thư mục gốc:
```
python -X utf8 tu-web/giao-dien/va-san.py
python -X utf8 tu-web/giao-dien/va-muc-31.py
python -X utf8 tu-web/giao-dien/lap.py
node tu-web/giao-dien/cong-cu/soat.js
```
Dòng cuối phải ra "Sạch hết". `va-muc-31.py` không khớp chỗ nào thì báo và không ghi gì. Ảnh trước và sau: `tu-web/giao-dien/xem/may-tinh-truoc-sau.jpg`, `dien-thoai-truoc-sau.jpg`.

**Trong đó có gì**
- Máy tính: khung rộng bằng nửa chiều cao cửa sổ, đứng giữa. Trước đây luôn rộng 560, và nền Bốc bảo tràn ra cả cửa sổ. `vw`, `vh` trong `style.css`, `giao-dien.css` đổi thành `cqw`, `cqh`; từ giờ cũng dùng vậy.
- Máy tính: chọn map có mũi tên, chấm bấm được, lăn chuột, phím trái phải. Trước đây dùng chuột gần như không đổi được map.
- **Cảnh giới giữ nguyên.** Người chơi dặn 13:50: "giao diện của cảnh giới oke mà, k cần thay đổi đâu". Hào quang và màn Cảnh giới không còn nằm trong mục này. Nếu đã lắp bản script trước 14 giờ thì chạy lại bốn lệnh, nó tự trả về như cũ.
- Tia sáng sau đồng hành phẩm cao: bớt gắt.
- Lời thoại dừng khi sang màn khác, không đè lên tên món, nút, giá nữa.
- Chữ khó đọc: tỉ lệ bốc, dòng phụ dưới tên màn, giá ở thương nhân trong trận, ghế khóa của đội.
- Tin "Lên 2 sao" xuống dưới chân, không che mặt. "Thiếu linh thạch" ở sạp hiện giữa sạp, không chìm dưới thanh dưới. Tên ở màn hết trận không bị cắt.
- Câu sai: đủ dược lực mà thiếu vật liệu thì Sảnh từng ghi "Tìm một công pháp để nhập đạo" dù đã nhập đạo. Bấm Chí bảo khi thiếu mảnh thì im.

## 36. Bảng chọn kỹ năng đè lên nút chiêu (LÀM TRƯỚC HẾT, 14:45 ngày 01/01/2027)

**Bên web kiểm ở bản 84: đạt.** Ba cỡ máy, cấp thấp và cấp 28, không chỗ nào đè, chọn xong nút hiện lại.

Người chơi gửi ảnh chụp iPhone: "cái skill với bảng chọn skill bị đè lên nhau kìa". Năm chấm bậc của "Thông mạch" nằm trên nút "Tự tung". Ở cảnh giới cao còn đè cả "Hộ Thể", "Phá Phong", "Vạn Kiếm" và hàng phù bên trái.

Lúc chọn thì trận đứng, các nút đó không dùng được. Cho chúng ẩn đi, chọn xong hiện lại. Thêm vào cuối `game/giao-dien.css`:
```
#app:has(>#veil.rutv:not([hidden])) #hud :is(.sk,.phu4){opacity:0;pointer-events:none}
```
Đã thử trên bản 78 ở 375x553, 393x852, 440x796, cấp thấp và cấp 28: trước có 5 tới 8 chỗ đè, sau thì sạch, chọn xong nút hiện lại. Đừng đẩy ba hình lên giữa màn và đừng đổi thành bảng che kín.

**Đạt khi:** ba lựa chọn không chạm nút nào ở mười cỡ máy của `soat.js`, kể cả lúc đủ năm chiêu và bốn phù.

## 38. Màn Chí bảo: chữ đè lên hình món dưới (bản 80)

Dòng "Mỗi đòn" mới thêm làm mỗi món cao hơn, nên ở máy thấp chữ món trên đè lên hình món dưới, và dòng "Luyện bậc" cuối đè lên số linh thạch. Bị ở sáu trên mười hai cỡ màn hình.

Bên web đã sửa trong `tu-tien.css`, không đụng code. Chạy `python tu-web/giao-dien/lap.py` rồi `node tu-web/giao-dien/cong-cu/soat.js`. Máy thấp thì hình nằm trái, chữ nằm phải; máy cao vẫn như cũ. Màn Đại yêu đã có trong `soat.js`, xem ở năm cỡ máy thấy ổn, không cần sửa.

**Đạt khi:** `soat.js` báo "Sạch hết".

## 37. Quái bị chém đôi trông như hình bị cắt khung

**Bên web kiểm ở bản 84: đạt.** Dừng hình lúc chín con đang ngã, không thấy cạnh thẳng nào.

Cũng trong ảnh đó, tên cướp ngã bên trái nhân vật có một cạnh thẳng đứng như bị khung cắt. Đây là kiểu chết `chem` trong `bodies()` ở `game/canh.js`: nửa trên trượt khỏi nửa dưới, cắt ngang thắt lưng bằng một đường thẳng tuyệt đối, xoay nằm ra thì thành cạnh dọc. Lúc trận đứng để chọn kỹ năng thì nhìn rất rõ.

Cho vết cắt chéo khoảng 15 tới 20 độ, mép mờ dần 4 tới 6 điểm, thêm một vệt sáng mảnh theo màu đòn. Dựng sẵn hai nửa một lần cho mỗi hình rồi dùng lại, đừng tính lại mỗi khung. **Đạt khi:** dừng hình lúc quái đang ngã, không thấy cạnh thẳng nào.

## 32. Tải toàn bộ tài nguyên (người chơi yêu cầu, 13:35 ngày 01/01/2027)

**Bên web kiểm ở bản 78: đạt, còn một chỗ nhỏ.** Tải đủ 71,6 MB cho 71,5 MB cần, kể cả một lần ngắt mạng ở 11,9 MB rồi tải tiếp. Xong tự mở lại. Mở lại và vào trận tải 0 MB. Tắt mạng vẫn vào được Thiên Nam, Đại Tấn, Tiểu Cực Cung. Đổi một hình thì chỉ hình đó tải lại. Bản lưu không mất gì.
- **Còn sót:** lúc mất mạng, nút "Tải tiếp" hiện ra nhưng chữ "Mất mạng, đã giữ phần tải rồi" bị số MB đè mất. Khi một file hỏng, ba file đang chạy cũng dừng và gọi `bao()` trừ byte sau khi màn báo đã vẽ. Trong `tai()` của `tai.js`, bỏ qua `bao` khi `cat.signal.aborted`. Màn "hết chỗ trống" cũng dính như vậy.
- **Đọc code thấy thêm, chưa thử:** `tai.js` cất `img/*.json` theo `?dấu`, còn `sw.js` tìm theo địa chỉ trơn, nên mất mạng thì khung chạy của trang phục có thể không lên. Sửa: trong `sw.js`, chỗ lấy từ kho khi mất mạng dùng `c.match(q.url, { ignoreSearch: true })`.
- Chưa thử trên iPhone thật.

Lời người chơi: "nên thêm tính năng, trong cài đặt, chọn tải toàn bộ tài nguyên, lúc tải thì lock ở giao diện tải, nào tải xong reload game lại cho mượt mà".

Ở bản 72, `game/` nặng khoảng 72 MB: hình 38, nhạc và giọng 34. `sw.js` đã cất hình theo dấu trong `anh.json`, nhưng bỏ qua `/am/` và chỉ cất thứ đã hiện ra.

**Nút.** Một dòng trong `setSheet0()`: "Tải toàn bộ tài nguyên", bên dưới ghi phần còn thiếu thật, ví dụ "Còn 51 MB". Đủ rồi thì ghi "Đã có đủ trong máy", nút thành "Kiểm lại". Đang trong trận thì mờ nút. Mở bằng Safari thường chứ không phải từ màn hình chính thì nhắc một câu: "Nên tải trong app ngoài màn hình chính", vì iPhone cho hai nơi hai kho riêng, và Safari có thể xóa kho khi lâu không mở.

**Màn tải.** Phủ kín, khóa mọi nút của game. Có thanh tiến độ theo byte thật, số MB đã tải trên tổng, và một nút nhỏ "Dừng". Nền dùng tranh có sẵn, không hộp chồng hộp. Dừng là về Cài đặt, phần đã tải giữ nguyên. Xong thì `save()` rồi tự `location.reload()`.

**Danh sách file do máy tạo.** `thu/day-len.sh` lúc đẩy ghi thêm `game/tai.json`: đường dẫn, dấu, số byte của mọi thứ trong `img/`, `am/`, js, css, json và `index.html`. Không gõ tay. Mở file này trong `.gitignore`. Dấu của nhạc và giọng thêm vào `anh.json` cùng kiểu với hình.

**Cách tải.**
- Trang tự mở `caches.open('pn-1')`, so dấu, chỉ `fetch` file thiếu hoặc đã đổi, bốn file một lúc, rồi `cache.put` thẳng. Không tạo `Image`, không `decode`, không gom mọi file vào bộ nhớ: hình chỉ giải nén khi game cần, kẻo Safari sập.
- Khóa cất phải giống hệt khóa trong `anh()` của `sw.js`: `href + '?' + dấu`; code thì theo cách `cat` đang cất. Tính đường dẫn từ địa chỉ trang, vì game nằm dưới `/pham-nhan-nhat-do/game/`.
- Kiểm số byte nhận đủ rồi mới cất.
- Service worker phải đang chạy trước khi tải, chưa có thì đăng ký và đợi `ready`. Cho `sw.js` phục vụ cả `/am/` từ kho theo dấu. Nhạc và giọng hiện đều đọc bằng `fetch` cả file; yêu cầu có `range` thì cứ đi thẳng ra mạng.
- Xin `navigator.storage.persist()`. Giữ màn hình sáng bằng `navigator.wakeLock` nếu có, quay lại trang thì xin lại.

**Bản mới.** Code vẫn hỏi mạng trước như bây giờ, không kẹt bản cũ. Người đã tải đủ mà có bản mới: vào game bình thường, tải ngầm các file đổi dấu lúc rảnh, không khóa màn. Xóa bản cũ của file vừa thay.

**Khi hỏng.**
- Mất mạng: thử lại ba lần, rồi báo "Mất mạng, đã giữ phần tải rồi" với "Tải tiếp" và "Dừng". Mở lại game rồi bấm tải thì tiếp từ chỗ cũ.
- Hết chỗ (`QuotaExceededError`): "Điện thoại hết chỗ trống, cần thêm khoảng N MB", có nút thoát.
- Một file 404 thì bỏ qua, ghi lại, không kẹt cả màn.
- Bản lưu nằm ở `localStorage`. Không đụng, không xóa gì ngoài kho `pn-*`.

**Đạt khi**
- Tải xong, tắt mạng, mở lại: vào Sảnh, đánh được ở cả tám vùng, có nhạc và giọng. Phông chữ Google thì được dùng phông thay.
- Bật mạng, mở lại và vào trận: tải dưới 0,5 MB, không tính code.
- Ngắt mạng giữa chừng rồi tải tiếp: tổng byte tải không quá 105% kích thước thật.
- Đổi một hình rồi đẩy bản mới: chỉ hình đó và code tải lại.
- Bản lưu trước và sau giống hệt. Bộ nhớ lúc tải không tăng quá 60 MB.

## 33. Chí bảo, linh thú, đòn vũ khí mạnh hơn (người chơi chọn "Làm cả 3", 13:36 ngày 01/01/2027)

Đo ở bản 69: cuối game, chí bảo nâng tối đa chỉ góp 3% sát thương, linh thú 1%, đòn vũ khí dưới 10%. Bỏ chí bảo ra vẫn tới đúng đợt cũ. Nuôi lâu mà không thấy gì.

**Lắp một lệnh**, ở gốc repo: `python -X utf8 tu-web/do-kho/va-muc-33.py game/logic.js`. Script báo lỗi nghĩa là dòng đó đã đổi, sửa tay theo ý dưới:
- Đòn thường và đòn lớn của vũ khí nhân theo đại cảnh giới: 1 / 1,3 / 1,8 / 2,5 / 3,3.
- Chí bảo: sát thương nhân thêm `1 + 1,8 x bậc`. Khiên của Hư Thiên Đỉnh từ `10 + 5n` lên `15 + 7,5n` phần trăm máu, câu mô tả đổi theo.
- Linh thú: cú cắn nhân thêm `1 + 0,7 x (cấp - 1)`; hồi máu và khiên dày dần, cấp 20 gấp gần 1,5.
- Quái dày máu thêm theo vùng để bù: Thiên Nam giữ nguyên, tăng dần tới 85% ở Tiểu Cực Cung.

**Đo sau khi lắp** (máy giả lập, bốn hệ, từ đầu tới đỉnh): Trúc Cơ 1,4 giờ, Kết Đan 4, Nguyên Anh 10, Hóa Thần 21, đỉnh 40 tới 42,5. Phần sát thương cuối game: chí bảo 18%, linh thú 10%, vũ khí 17%. Bỏ chí bảo mất 1,3 đợt, bỏ linh thú mất gần 2.

**Cho người chơi thấy:** ba chí bảo và linh thú giờ đánh to hơn, nên số sát thương và hiệu ứng lúc trúng phải xứng. Dùng hiệu ứng đang có, chỉ cho to dần theo bậc. Trong màn Chí bảo và Linh thú ghi con số sát thương thật, để thấy nó tăng khi nâng.

**Đạt khi:** `node tu-web/do-kho/ti-trong.js <bản lưu> 7` ở Hóa Thần cho chí bảo trên 12%, linh thú trên 7%, vũ khí trên 13%; bản lưu cũ mở bình thường.

## 29. Số hồi ở màn Cốt truyện bị nhảy (13:08, 01/01/2027)

Người chơi gửi ảnh Thiên Nam và Huyết Sắc Cấm Địa: "sao số thứ tự k liên tục vậy". Thiên Nam hiện 8 rồi tới 10, Huyết Sắc hiện 7 rồi tới 9. Các vùng sau cũng có chỗ nhảy.

**Vì sao.** Vòng tròn đang ghi số đợt quái, tức khóa của `Truyen.at` trong `game/story.js`. Đợt nào không có cảnh truyện thì mất số đó.

**Làm.** Trong `talesSheet` (`game/main.js`, dòng 592), ghi thứ tự của hồi trong vùng thay cho số đợt: 1, 2, 3... tới đúng tổng ở dòng "Đã qua 9/9 hồi".
- `<i>${on ? n : LOCK}</i>` thành `<i>${on ? i + 1 : LOCK}</i>`
- `aria-label`: `'Đợt ' + n` thành `'Hồi ' + (i + 1)`

Áp dụng cho cả tám vùng và cả hai nhân vật. Bên web tìm trong `main.js` không thấy chỗ nào khác ghi số hồi; nếu laptop gặp thì sửa cùng cách.

**Giữ nguyên:** khóa đợt trong `Truyen.at`, mã cảnh, bản lưu, và lúc nào mở hồi nào. Chỉ đổi số hiện ra.

## 30. Trong trận nhân vật đi trễ sau ngón tay (phần A xong, còn phần B)

**Bên web kiểm ở bản 71: phần A đạt.** Bắt đầu đi 33 ms, đủ tốc độ 50, quay đầu 50, quay đầu đủ tốc độ 67, trôi 2,3 điểm. Đang đợi người chơi nói cảm giác trên iPhone. Còn phần B.

Người chơi báo 13:05 ngày 01/01/2027: "sao trong trận cảm giác di chuyển nhân vật bị delay, quá nhiều hiệu ứng hay sao?"

**Nguyên nhân chính không phải hiệu ứng, mà là cách đọc ngón tay** (bản 50 cũng y vậy):
- `game/main.js`, sự kiện `pointermove` của `#stage`: `R = 46`. Phải kéo 46 điểm mới đủ tốc độ. Muốn quay đầu phải kéo ngược hết 46 điểm mới bắt đầu đổi hướng.
- `game/logic.js`, đầu `step(dt, mx, my)`: `dt * (mx || my ? 20 : 26)` làm mềm tốc độ, thêm khoảng 0,1 giây.

**Phần A, sửa tay điều khiển.** `git pull`, rồi ở gốc repo: `python3 tu-web/va-muc-30.py game`. Script sửa ba chỗ: tâm bám theo ngón ở 22 điểm, kéo 14 điểm là đủ tốc độ, dưới 2 điểm thì đứng; làm mềm còn 60 lúc chạy, 30 lúc dừng. Script báo lỗi nghĩa là dòng đó đã đổi, sửa tay theo ý trên. Vòng tròn vẽ trên màn giữ nguyên cỡ.

Đo trong game đang chạy, ngón kéo 60 điểm trong 100 ms, quay ngược 120 điểm trong 150 ms (giữa 5 lần, máy ảo 60 khung):

| | Bản 69 | Sau khi chạy script | Mốc đạt |
|---|---|---|---|
| Bắt đầu đi | 50 ms | 35 ms | tối đa 50 |
| Đủ tốc độ | 150 ms | 50 ms | tối đa 70 |
| Bắt đầu quay đầu | 117 ms | 50 ms | tối đa 70 |
| Quay đầu đủ tốc độ | 214 ms | 67 ms | tối đa 90 |
| Thả tay còn trôi | 2,8 điểm | 2,3 điểm | tối đa 3 |

Đo lại: mở server ở gốc repo, `node tu-web/do-kho/do-tay.js ban70 <cổng>`. Lên bản ngay khi phần A đạt, đừng đợi phần B.

**Phần B, vẽ nhẹ hơn mà hình không đổi.** Đợt 12, khoảng 55 quái: mỗi khung tô khoảng 7 lần màn hình (bản 50 là 7,8, nên không nặng thêm). Gần 5 phần là ba lớp phủ kín màn, hiệu ứng chỉ khoảng 1 phần:
- nền đất lát gạch trong `arena()` (`c.drawImage(T0, x, y)`): 2,3, gồm cả phần lòi ra ngoài màn;
- hạt nhiễu, dòng cuối của `air()`: 1,7, cũng gồm phần lòi ra ngoài;
- lớp sương và ánh sáng `khi9` trong `air()`: 1,0.

Thử đưa sương và hạt nhiễu ra hai lớp riêng chồng trên `#cv` cho máy tự ghép, thay vì tô lại vào nền vẽ mỗi khung. Chụp trước và sau ở cùng một cảnh: màu, độ đậm, thứ tự trên dưới phải như cũ, chữ và cần điều khiển không bị mờ đi. Hình khác hoặc không nhanh hơn thì bỏ. Không cắt hiệu ứng nào.

Chưa đo được trên iPhone thật: máy ảo không có chip đồ họa nên số khung hình ở độ nét 3x không dùng được. Nhờ số fps trong trận khi người chơi chơi.

## 28. Màn hình giật lên xuống trên iPhone (bên web đã sửa, bản 69)

Người chơi quay màn hình lúc 12:52, 01/01/2027: "lỗi gì đây". Mở từ màn hình chính, cả cảnh nhảy qua lại 62 điểm gần như mỗi khung.

**Vì sao.** Lỗi của `san.js` mục 27. iOS báo cao 894, `san.js` kéo trang lên 956; trang cao lên thì iOS báo đủ 956, `san.js` tưởng không thiếu nên thả về 894, rồi lặp mãi.

**Đã sửa.** Chiều cao chốt một lần cho mỗi bề ngang, chỉ đo lại khi xoay máy. Thêm cầu chì: hai số đo thay nhau liên tục thì đứng yên. `soat.js` nay giả đúng kiểu báo số này của iOS: bản cũ báo "màn hình giật: 35 lần", bản mới sạch. `tu-web/giao-dien/san.js` cũng là bản mới nên chạy lại `va-san.py` không làm lỗi quay lại.

## 27. Chồng chữ ở Động phủ, chỗ đứng ghim theo một máy (LÀM TRƯỚC HẾT)

Người chơi gửi ảnh Động phủ lúc 11:58, 01/01/2027: "thấy gì k, cái gì mà overlap tùm lum", "bạn phải tự scale theo màn hình chứ, hardcode hoài". Máy 440x956, mở từ màn hình chính.

**Vì sao.** Mở từ màn hình chính thì iPhone báo chiều cao thiếu phần tai thỏ (894 thay vì 956), nên cả khung hụt 62 điểm và "Vẽ phù", "Dược viên" chui dưới thanh. Chỗ đứng lại ghim số nên máy khác cỡ là lệch.

**Làm**
1. `git pull`
2. `python -X utf8 tu-web/giao-dien/va-san.py`
3. `python -X utf8 tu-web/giao-dien/lap.py`
4. `node tu-web/giao-dien/cong-cu/soat.js` tới khi in "Sạch hết" (thiếu playwright thì `npm i -D playwright` ở ngoài kho; có Chrome sẵn là chạy).

Rồi xem mắt, ghi số bản, đẩy, ghi "Mục 27: xong, bản ..." vào `game/DA-SUA.md`. Nếu `va-san.py` báo không khớp thì nó chưa ghi gì: ghi chỗ nó báo vào `game/DA-SUA.md` và đẩy, bên web sửa lệnh.

**Có gì mới.** `san.js` đo màn thật một lần cho mọi trang. Động phủ tách nền và sáu vật (Trận kỳ của bản 64 cắm giữa lò và đe, mở rồi mới hiện), tự xếp theo chỗ trống, nhãn dưới chân từng vật. Nhân vật, Đội, Linh thú, Bốc bảo, Hành trình cũng lấy chỗ từ số đo đó. Màn Trận kỳ: nền bỏ năm lá vẽ sẵn (trước thấy hai lớp cờ), cờ cắm đúng trụ và co theo màn để không đè giá.

**Từ nay** mọi màn mới theo phần "Chỗ đứng" trong `tu-web/giao-dien/QUY-TAC.md`, và chạy `soat.js` trước mỗi lần đẩy.

**Bên web đã thử trên bản sao của bản 65:** 34 màn ở mười cỡ máy, không còn chỗ chồng. Chưa thử trên iPhone thật. Ảnh: `giao-dien/xem/co-gian-truoc-sau.jpg`.

## 15. Trận pháp, phù lục, khôi lỗi

**Bên web kiểm ở bản 60: trận pháp đạt.** Bày được, vòng trận rõ, trúng đòn nặng thì vỡ. Trận kỳ làm theo mục 18, không theo bản đề nghị cũ bên dưới.

**Đề nghị cho trận pháp (bản 57), làm tiếp theo.** Một trận duy nhất, không thêm màn rối: **Điên Đảo Ngũ Hành Trận**, mở ở Nguyên Anh, đặt trong Động phủ.
- Năm lá trận kỳ Kim, Mộc, Thủy, Hỏa, Thổ, mỗi lá 12 bậc, tổng 60 bậc nhỏ. Nâng bằng linh thạch, Huyền Thiết, Canh Tinh đang dư. Giá đặt sao cho khoảng hai lượt ở Nguyên Anh, bốn lượt ở Hóa Thần thì được một bậc, mỗi bậc thêm chừng 0,5 tới 1% một chỉ số theo hệ.
- Trong trận: vòng trận hiện ở một chỗ trên đất, đứng trong thì đánh mạnh hơn, cứ khoảng 40 giây dời chỗ. Đòn báo trước của tinh anh và trùm vẫn rơi vào đó, nên phải chọn lúc đứng lúc bỏ. Như vậy đứng yên một chỗ không còn lợi (mục 17).
- Đủ ba bậc đều cả năm lá thì vòng trận đổi dáng một lần, để nhìn là biết đã mạnh.
- Cần giữ: tổng giờ tới đỉnh không ngắn hơn 44, lượt trống ở Hóa Thần xuống dưới một phần ba.

**Bên web kiểm ở bản 51: phù lục đạt.** Vẽ Hỏa Long Phù bằng ngón tay được hai tấm, dùng trong trận thấy lửa và quái chết. Ba lá còn lại chưa thử trong trận. Trận pháp, khôi lỗi để sau; mục 21 làm trước.

Bên web đề nghị làm **trận pháp** trước, sau mục 17 tới 19: bày trận ở một chỗ trên map, đứng trong trận thì mạnh hơn nhưng phải bỏ chỗ khi có đòn báo trước, mỗi lượt đổi chỗ vài lần. Nó làm việc chọn chỗ đứng có ý nghĩa, hợp truyện (trận kỳ, Đại Canh Kiếm Trận) và tiêu được linh thạch, Canh Tinh đang dư. Phù lục, khôi lỗi để sau, chỉ làm khi trận pháp đã ổn, tránh quá nhiều thứ cùng lúc.

Người chơi đã cho thêm tính năng mới (08:28, 01/01/2027: "2 bên tự luân phiên nhau fix và test nhé thêm tính năng nếu có"), nên tới lượt thì làm luôn, không cần gửi kế hoạch trước. Làm từng món một, món đầu chạy ổn rồi mới sang món sau.

## 14. Mỗi vùng một mối nguy riêng

**Bên web kiểm ở bản 49: hình đạt, sức còn quá nhẹ.** Đã gọi thử sóng, lốc, dung nham, bão tuyết, đều báo trước rõ. Nhưng ở bản lưu thử Hóa Thần, một lần trúng chỉ mất 100 tới 246 máu trên 76 tới 86 nghìn, nên không cần né. Sửa chung ở mục 17.

Ví dụ sóng ở Loạn Tinh Hải, bão tuyết ở Tiểu Cực Cung, để tám map chơi khác nhau.

## 23. Tải sẵn phần trận

**Bên web kiểm ở bản 88: gần đạt, khép lại.** Cấp 28, mạng giả 9 Mbps, vào trận ngay: từ 10 giây, 10,4 MB còn 5,8 giây, 6,0 MB. Trang phục tách tấm hiện đúng ở cả hai nhân vật. Không cần làm thêm.

**Bên web kiểm ở bản 71: đạt.** Mạng 4G giả 9 Mbps: người mới bấm được sau 1,9 giây, đã tải 1,42 MB. Còn sót: mở game rồi bấm vào trận ngay thì đợi 10 giây, tải 10,4 MB. Lúc đó cho tải hình của trận trước, nhạc và giọng tải sau, đừng bắt trận đợi âm thanh. Cần: đánh được trong 5 giây.

Lần đầu mở game tải 6,8 MB, vào trận tải thêm 8,9 MB, phần lớn là `am/tran.mp3` (1,5), nhạc map (1,1), `than.webp` (0,9), `am/loi-trum.mp3` (0,7), ảnh map (0,4). Đo ở bản 60.
- Ở Sảnh, khi hình đã hiện và máy rảnh (`requestIdleCallback`, không có thì `setTimeout`), tải dần: `than.webp`, ảnh map của map cao nhất đang mở, `tran.mp3`, nhạc map đó. Từng file một, nhường cho hình đang cần.
- Màn chọn nhân vật của người mới chỉ tải thứ nó hiện; `mon.webp`, `pets.webp`, `mates.webp` tải sau.
- Đạt khi: ở Sảnh 15 giây rồi vào trận thì tải thêm dưới 1,5 MB; mở lần đầu dưới 4 MB trước khi bấm được.

## 24. Khựng trong trận

**Bên web kiểm ở bản 88: đạt.** Trụy Ma Cốc, 45 giây, 2.700 khung: khung dài nhất kiếm 17, thương 23 mili giây, không khung nào quá 35.

**Bên web kiểm ở bản 71: gần đạt.** 45 giây mỗi hệ, khoảng 2.700 khung, tính riêng mã game: kiếm 2 khung quá 35 mili giây, cung 1, thương 1, quạt 2, khung giữa chỉ 2,3. Hệ nào cũng có đúng một khung khoảng 70. Tìm khung đó là việc gì rồi làm trước lúc chuyển cảnh.

Có khung hình mất 80 tới 90 mili giây, trong đó `getImageData` ở `fx.js` (tô màu hình hiệu ứng lần đầu dùng) hết khoảng 85. Đo trên máy của bên web, chưa đo trên iPhone, nên nguyên nhân mới là phỏng đoán.
- Tô màu sẵn mọi hiệu ứng của hệ vũ khí, chí bảo và năm hệ trong lúc đang chuyển cảnh vào trận (đã có `wait(80)` ở `enter`), mỗi khung một hình.
- Không bớt hiệu ứng. Đạt khi: trong trận không còn khung nào trên 35 mili giây do JS.

## 25. Lưu trận đang đánh dở

**Người chơi bảo bỏ. Đừng làm.** Thay bằng nhận gì vào túi luôn, bản 72. **Bên web kiểm ở bản 72: đạt.** Nhặt đồ, chuyển ứng dụng rồi quay lại, đóng trang giữa trận, mở lại: đồ và linh thạch đủ, không nhân đôi. Chưa thử trên iPhone thật.

iPhone tắt trang khi có cuộc gọi hoặc mở app khác lâu thì mất lượt. Không cần lưu cả chiến trường: lưu **đầu mỗi đợt**.
- Sau mỗi lần `enter(z)` trong trận ghi vào bản lưu: map, độ khó, đợt, giờ, số quái, kỹ năng đã chọn và bậc, máu, hồi sinh còn hay hết, tổng nhặt được (`sum`), số phù đã dùng, ngày của cơ duyên.
- Mở game mà còn trận dở dưới 12 giờ: một bảng nhỏ "Đang đánh dở đợt N ở ..." với hai nút "Đánh tiếp" và "Thôi". "Thôi" thì hiện bảng cuối lượt như thua.
- Đồ đã vào túi từ các đợt trước thì không được cộng lại. Đánh tiếp bắt đầu lại từ đầu đợt đó, máu như lúc lưu, và chỉ được dùng một lần cho mỗi đợt, để không tắt mở cho tới khi thắng. Trấn Yêu Tháp cũng vậy.
- Đạt khi: tắt hẳn trang ở giữa đợt 5 rồi mở lại thì vào đúng đợt 5, kỹ năng đủ, linh thạch và túi đồ không nhiều hơn.

## 26. Trùm tuần

**Bên web kiểm ở bản 84: màn hình đạt, thưởng và độ khó xem mục 39.** Hành trình, màn chờ, đếm ngược, thanh khiên rõ ràng, không đè nhau ở 393x852.

**Bên web kiểm luật ở bản 78: chưa đạt, trùm quá dễ từ khi có mục 33.** Đo bằng `do-kho/dai-yeu.js`, 20 trận né và 10 trận đứng yên mỗi mốc, bản lưu chơi theo số của mục 33:
- Cuối Kết Đan: né thắng 20/20, đứng yên 1/10. Cuối Nguyên Anh: né 20/20, đứng yên 4/10. Cuối Hóa Thần: né 9/20, đứng yên 0/10, đạt. Mới vào mỗi cảnh giới: 0/20, đạt.
- Tăng máu 1,5 lần: cuối Kết Đan né còn 14/20, cuối Nguyên Anh 12/20, đứng yên 2/10 và 0/10. Nên lấy `TUANH` khoảng 1,6 lần ở Kết Đan và 1,5 lần ở Nguyên Anh, Hóa Thần giữ nguyên.
- Riêng đứng yên ở Kết Đan vẫn thắng 2/10: thêm đòn nhắm thẳng chỗ đang đứng, đứng quá 4 giây thì đau hơn.
- Phần thưởng đúng: một Pháp bảo, 5 Canh Tinh, một dấu ấn, không linh thạch.

Làm sau cùng. Một chỗ "Đại yêu" trong Hành trình, mở từ Kết Đan, không thêm mục ở thanh dưới.
- Mỗi tuần một trùm lấy trong tám trùm đã có, xoay vòng theo tuần (tính từ `st.gio`, thứ hai đổi), ghép thêm một trong các luật: nhanh hơn, hai vòng đạn, gọi quái, hút máu, khiên từng chặng. Màn chờ nói rõ trùm và luật tuần này.
- Chỉ có trùm, không có đàn quái, ba phút. Máu và đòn theo cảnh giới của người chơi, đặt sao cho máy né giỏi vừa lên cảnh giới thua, gần cuối cảnh giới mới thắng. Không giới hạn số lần thử, thưởng nhận một lần mỗi tuần.
- Thưởng lần đầu hạ: một món trang bị bậc cao nhất đang mặc được, chắc chắn Pháp bảo, có dấu ấn tuần (viền riêng, không thêm chỉ số lạ), và 5 Canh Tinh. Không thưởng đan, linh thảo hay linh thạch, để không làm game ngắn đi. Mỗi trùm hạ được ghi một con dấu vào Sổ sưu tập.
- Đạt khi: máy đứng yên không bao giờ thắng, máy né thắng trong khoảng một phần ba tới hai phần ba số lần ở cuối mỗi cảnh giới.

# Đã xong, giữ để tra

**Bên web kiểm ở bản 66: đồ mặc theo vùng chạy bốn khung, đạt.** Xem Mặc Giao và Côn Ngô của Hàn Lập, Băng Phách và Thần Phong của Nam Cung Uyển: chân đổi bước thật, giày đúng màu, thân và vũ khí không nhảy.

## 17. Đứng yên vẫn thắng gần bằng người né giỏi

**Bên web kiểm ở bản 66: đạt.** Đứng yên khoảng 4 giây thì thanh máu ngả xám, có câu nhắc và vòng đỏ dưới chân. Số đo ở các map giữ như bên dưới, laptop đo riêng cũng ra dưới một nửa ở bốn map.

**Cách sửa đã chọn.** Lắp luật cho cả mục 17 và 18: `python -X utf8 tu-web/do-kho/va-muc-17-18.py game/logic.js`
- Từ Trúc Cơ, quanh quẩn trong 70 điểm quá 4 giây thì mọi nguồn hồi máu chỉ còn 35%, và cứ 2,2 giây một vòng đỏ giáng ngay dưới chân, báo trước 1,1 giây. Bước ra khỏi chỗ là hết.
- Làm tay trong `main.js`: sự kiện `sat` hiện một câu "Đứng lâu, khí huyết ngưng trệ", mỗi lượt tối đa hai lần; khi `B.sc?.lau` thì thanh máu ngả xám.
- Đã thử, mỗi bên bốn lượt, đứng yên so với né: Huyết Sắc 1,5 so với 9; Loạn Tinh Hải 1 so với 11; Mộ Lan 5,5 so với 14; Đại Tấn 5 so với 15; Côn Ngô 4 so với 11. Người né gần như không đổi. Vẫn bày được Ngũ Hành Trận, vì vòng trận rộng 105 điểm, bước qua lại trong đó là đủ.

**Bên web kiểm ở bản 60: chưa đạt ở cuối game.** Số đợt đứng yên so với né, mỗi bên bốn lượt: Huyết Sắc 3 so với 8; Loạn Tinh Hải 7,5 so với 12; Mộ Lan 10 so với 14; Đại Tấn 11,5 so với 15; Côn Ngô 7,5 so với 11. Trận pháp không làm đứng yên lợi hơn. Lý do còn lại: từ Nguyên Anh, hồi máu từ mọi nguồn cộng lại khoảng 8% mỗi giây, nhiều hơn số máu mất.

**Bên web kiểm ở bản 51: đạt một phần.** Số đợt đứng yên so với né: Huyết Sắc 3 so với 12 (đạt); Loạn Tinh Hải 14 so với 16 (chưa đạt, bên laptop đo ra 0,33); Mộ Lan 15 so với 19 (chưa đạt, khớp số laptop). Đo bằng `tu-web/do-kho/dung-yen.js`, nhân vật vừa lên cảnh giới. Chuyện 8,7 giờ: xem mục 21.

- Đo ở map vừa mở, ba lần mỗi kiểu. Người mới ở Thiên Nam: đứng yên tới đợt 1, né đòn tới đợt 3, tốt. Trúc Cơ: 6 so với 12 ở bản 48, 9 so với 12 ở bản 49. Kết Đan: 15 so với 12 tới 18. Nguyên Anh: 15 tới 18 so với 18. Hóa Thần ở Côn Ngô Sơn: 12 so với 15. Từ Kết Đan trở đi chỉ số quyết định hết.
- Cần làm: đòn có báo trước (vòng đỏ, vệt đỏ, chiêu trùm, mối nguy của vùng) lấy theo phần trăm máu tối đa, ví dụ quái thường 8%, mối nguy 12%, trùm 20 tới 25%, thủ giảm được nhiều nhất một nửa. Đòn chạm thường giữ như cũ. Chỉ áp dụng từ Trúc Cơ, và phần báo trước không được ngắn đi, để khó mà công bằng.
- Đạt khi: từ Trúc Cơ tới Hóa Thần, đứng yên tới nhiều nhất nửa số đợt của người né đòn (`do-kho/dung-yen.js`).

## 18. Từ Nguyên Anh, đánh mãi không mạnh thêm

**Bên web kiểm ở bản 66: đạt, giữ nguyên số.** Màn Trận kỳ rõ, chạm lá nào nâng lá đó, "Nâng nhanh hết" chia đều năm lá, vòng trận ở bậc 24 dày và sáng. Hai máy chơi bằng `logic.js` bản 66 từ Nguyên Anh tới đỉnh: lượt không mạnh thêm 4 trên 111 ở Nguyên Anh, 47 trên 193 ở Hóa Thần; tới đỉnh giờ thứ 42 và 43, năm lá cùng bậc 24.

Laptop đo ra 102 trên 221 vì thiếu linh thạch. Rất có thể máy của laptop vẫn mua lượt chiêu mộ sau khi mọi đồng hành đã đủ sao, lúc đó chỉ nhận lại một phần giá. `choi.js` của bên web thôi mua khi không còn ai thiếu sao, và để dành tiền cho chí bảo. Laptop thử `choi.js` bản mới rồi so. Chưa cần hạ `kyGia`: hạ nữa thì năm lá đầy sớm và cuối đường lại trống.

**Cách sửa đã chọn: năm lá trận kỳ**, cùng lệnh lắp với mục 17.
- Mở từ Nguyên Anh (tới bậc 8), vào Hóa Thần thì tới bậc 24. Kim, Mộc, Thủy, Hỏa, Thổ, mỗi bậc thêm 1% công, 1% máu, 1% tốc đánh, 2% lực chí mạng hoặc 2% thủ. Giá gồm linh thạch, Huyền Thiết, Canh Tinh (`kyGia`). Lệnh lắp cũng nâng số đan của Hóa Thần từ 4600 lên 5000 để giữ độ dài.
- Đã cho hai máy chơi từ Nguyên Anh tới đỉnh: lượt không mạnh thêm ở Nguyên Anh 0 trên 112, ở Hóa Thần 29 trên 194 (trước 120 trên 204). Tới đỉnh 43 giờ khi chưa nâng số đan; với 5000 thì ước chừng hơn 44, chưa chạy lại.
- Còn lại: nhân vật đã lên đỉnh và nâng hết trận kỳ thì đứng yên vẫn tới khoảng 60 tới 70% số đợt của người né. Từ đầu tới lúc vừa vào Hóa Thần thì đạt.
- Làm tay: một chỗ "Trận kỳ" trong Động phủ, một màn không cuộn, năm lá cờ cắm quanh vòng trận, dưới mỗi lá là bậc và giá, chạm lá nào nâng lá đó. Chấm báo khi có lá nâng được. Nút "Nâng nhanh hết" nâng luôn trận kỳ. Cả năm lá cùng đạt bậc 6, 12, 18, 24 thì vòng trận trong trận sáng và dày thêm một nấc.

**Bên web kiểm ở bản 60: Nguyên Anh đạt, Hóa Thần chưa.** Máy đo của bên web có lỗi tiêu tiền (bỏ sót chí bảo và cấp đồng hành), nay đã sửa nên số dưới đây thay cho các số cũ. Lượt không mạnh thêm: Nguyên Anh 5 trên 113, Hóa Thần 120 trên 204. Tới đỉnh vẫn 44 tới 45 giờ, nhưng dư 0,8 tới 2,2 triệu linh thạch, hơn 40 nghìn Huyền Thiết và 1.500 Canh Tinh không có chỗ dùng.

**Bên web kiểm ở bản 57: cấp chiến đấu đạt, lượt trống chưa.** Lượt không mạnh thêm: Luyện Khí tới Kết Đan không có lượt nào, Nguyên Anh 46 trên 197, Hóa Thần 222 trên 359. Cuối đường lại dư linh thạch, Huyền Thiết, Canh Tinh. Nên để trận pháp ở mục 15 lo luôn chỗ này, xem đề nghị ở đó.

**Bên web kiểm ở bản 54: khá hơn, chưa đạt.** Lượt về tay không ở Nguyên Anh còn 22 trên 190 (trước khoảng chín phần mười ở cuối game), nhưng ở Hóa Thần vẫn 215 trên 344. Một lý do: cấp chiến đấu chạm trần 300 ngay khi vào Hóa Thần (giờ thứ 23 trên 46), không phải khoảng 200 như ghi trong `DA-SUA.md`. Nên cho `cNeed` dốc hơn từ cấp 180 để 300 rơi vào cuối Hóa Thần. Làm sau mục 21.

- Luyện thể và Thần thức đầy 30 tầng từ Trúc Cơ hậu kỳ, khoảng giờ thứ 4. Cấp chiến đấu kịch 300 khoảng giờ thứ 24. Cường hóa chạm trần ngay khi vừa lên cảnh giới. Cuối đường còn dư khoảng 34 triệu linh thạch, 36 nghìn Huyền Thiết, 250 nghìn linh nhục, 1.600 Canh Tinh.
- Vì thế sức nhảy gấp 2,5 tới 3,5 lần lúc đột phá đại cảnh giới rồi gần như đứng im nhiều giờ.
- Cần làm, chỉ chỉnh cái đang có, không thêm hệ mới:
  1. Trần Luyện thể, Thần thức theo cảnh giới (ví dụ 10, 15, 20, 25, 30), giá tăng theo cảnh giới.
  2. Cấp chiến đấu không kịch trần trước Hóa Thần đại viên mãn.
  3. Trần cường hóa mở dần theo tiểu cảnh giới, giá những cấp cuối đắt hẳn lên để hút Huyền Thiết và linh thạch.
  4. Giảm bước nhảy khi đột phá còn khoảng gấp 1,6, phần còn lại chia đều cho các tiểu cảnh giới.
- Giữ nguyên sức của bản lưu đang chơi, không ai bị yếu đi sau khi cập nhật.
- Đạt khi: không có ba trận liền nào mà không mạnh thêm, và tổng thời gian không ngắn hơn bảng trên.

**Bên web kiểm ở bản 62: trang phục chạy bốn khung, đạt.** Xem bốn bộ `lien`, `loan`, `long`, `truc` lúc Luyện Khí: chân đổi bước thật, thân và vũ khí không nhảy chỗ.

## 3. Mặc đồ mà hình nhân vật không đổi

**Bên web kiểm ở bản 61: đạt.** Đã thử cả 9 kiểu áo cho cả hai nhân vật ở Sảnh, với đủ bốn hệ vũ khí: tay cầm đúng món, không lệch, không thiếu ảnh. Trong trận thử bốn bộ cho mỗi người (Mặc Giao thương, Băng Phách cung, Phần Ma quạt, Phong Vân kiếm): cùng áo, cùng vũ khí với Sảnh. Chưa thử trên iPhone thật.

- Thấy gì: mặc đủ 5/5 bộ Mặc Giao (đỏ) hay Băng Phách (trắng), Hàn Lập vẫn áo xanh, kiếm ngọc ở sảnh, túi đồ và trong trận.
- Cần làm: có trang phục thì hiện trang phục, không thì hiện đồ đang mặc, ô trống giữ áo của hệ. Sảnh và trận dùng cùng một hình. Ít nhất vũ khí và áo phải đúng.
- Ảnh: máy thuê đang vẽ 18 bộ theo đồ mặc, kèm hình trong trận, dự kiến khoảng 10:30 sáng 01/01 giờ Việt Nam có trong thư mục Drive `pham_nhan`. Chưa có thì làm mục khác trước.
- Chỗ chọn hình: `V.lead.now` trong `game/dan.js`.

## 21. Game ngắn quá: linh thạch khó kiếm hơn, và giới hạn mỗi ngày (LÀM TRƯỚC HẾT)

**Bên web kiểm ở bản 57: đạt cả ba phần.** Ba máy chơi từ Phàm Nhân tới Hóa Thần đại viên mãn hết 44, 45 và 49 giờ (Trúc Cơ 1,4; Kết Đan 4,3; Nguyên Anh 10,5; Hóa Thần 23), cấp chiến đấu tới đỉnh mới 280. Đặt cơ duyên gần đầy rồi đánh: nhận đúng phần còn lại, cuối lượt có dòng báo, vạch ở Hành trình đầy. Chỉnh giờ tới lui nhiều lần chỉ ăn được một lần.

Việc nhỏ: câu của chủ tiệm ("Mời khách quan vào...") còn treo khi đã sang màn Nhân vật, đè lên hàng chỉ số và cả bảng Cài đặt. Đổi màn thì nên tắt câu đang hiện.

Người chơi, 09:47 ngày 01/01/2027: "nếu vậy thì lỏ quá, chơi game gì nhanh òm chán v, vậy giờ làm linh thạch khó kiếm hơn đi chứ", rồi "thêm kiểu, giới hạn 1 ngày kiếm đc bao nhiêu tài nguyên hay gì thôi".

**Vì sao ngắn.** Ở bản 54, máy tự chơi biết mua lượt Chiêu mộ bằng linh thạch tới Hóa Thần sau khoảng 4 giờ. Người đã đủ sao mà gặp lại thì `meetMan` trả linh thảo và Tụ Linh Đan (`TANG`), số lượt không giới hạn, mà đánh một giờ đủ tiền mua năm trăm tới hơn một nghìn lượt. Hai bên từng đo lệch (8,7 và hơn 50 giờ) chỉ vì máy của laptop có mua lượt, máy của bên web thì không. Số ngắn mới đúng.

**Phần A, số liệu: lắp một lệnh**, từ thư mục gốc: `python -X utf8 tu-web/do-kho/va-muc-21.py game/logic.js`

| Chỗ sửa | Cũ | Mới |
|---|---|---|
| Linh thạch từ quái, liên trảm, rương trong trận | 1 | 0,33 |
| `rollCost`, kéo theo giá bốc bảo, sạp, cường hóa | 60 × 1,6^cảnh giới | 60 × 2,2^cảnh giới |
| Gặp lại người đủ sao, `TANG` | linh thảo 6 hoặc 12, đan, trứng, 2 Canh Tinh | Huyền Thiết 1, 2, 4, 8, hoặc 1 Canh Tinh |
| Linh thạch hoàn lại lúc đó | 0,6 | 0,25 của `leaveGain` |
| `PILLN` Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần | 800, 1700, 3000, 4600 | 450, 1100, 2000, 4600 |

Cần thêm tay: hình Huyền Thiết ở màn chiêu mộ khi gặp lại người đủ sao. Bế quan, thành tựu, nhiệm vụ ngày, điểm danh, tháp để nguyên: chúng tính theo giá lượt nên tự giữ giá trị, và mỗi ngày chỉ bằng vài lượt. Bán đồ thì giá không tăng theo `rollCost` nên tự nhẹ dần.

Đã cho ba máy chơi hết từ Phàm Nhân tới đỉnh với số mới (thương khéo, thương vụng, kiếm khéo), giờ tính cả nghỉ 45 giây mỗi lượt:

| Tới | Trúc Cơ | Kết Đan | Nguyên Anh | Hóa Thần | Đại viên mãn |
|---|---|---|---|---|---|
| Giờ | 1,4 tới 1,6 | 4,2 tới 5,0 | 10,2 tới 11,4 | 22,8 tới 23,5 | 45,1 tới 46,7 |

Mỗi cảnh giới lâu khoảng gấp đôi cảnh giới trước. Từ đầu tới hết Kết Đan không lượt nào về tay không.

**Phần B, giới hạn mỗi ngày.** Tính từ Trúc Cơ; Luyện Khí không giới hạn để người mới chơi trọn buổi đầu.

| Nhặt trong trận, mỗi ngày | Trúc Cơ | Kết Đan | Nguyên Anh | Hóa Thần |
|---|---|---|---|---|
| Linh thạch | 90.000 | 220.000 | 500.000 | 600.000 |
| Linh thảo | 3.500 | 3.500 | 3.500 | 3.500 |
| Tụ Linh Đan | 100 | 100 | 100 | 100 |

- Mức này bằng khoảng hai giờ rưỡi đánh. Chơi hai giờ một ngày thì gần như không chạm, nên không bị phạt hai lần; lên đỉnh mất ít nhất khoảng 18 ngày.
- Chặn ở `bank` (linh thạch, linh thảo) và `pill('khi')`. Linh thạch bán đồ và `price` khi túi đầy cũng tính vào. Quà nhiệm vụ, điểm danh, thành tựu, tháp, bế quan không tính.
- Lượt chiêu mộ không cần giới hạn riêng, vì linh thạch đã có giới hạn.
- Trang bị, Huyền Thiết, công pháp, mảnh chí bảo, vật liệu độ kiếp, kinh nghiệm chiến đấu, truyện, mốc map vẫn rơi bình thường. Đã thử sáu lượt liền không có linh thạch, thảo, đan: lực chiến vẫn tăng 16 tới 21%.
- Hiện: một vạch mảnh ở Hành trình, chữ "Cơ duyên hôm nay", lấy món gần đầy nhất; chạm thì thấy ba con số. Đầy thì màn cuối lượt ghi một dòng: "Cơ duyên hôm nay đã đủ, trang bị vẫn rơi". Không hiện bảng chặn giữa trận.

**Phần C, chỉnh giờ điện thoại.** Đã thử trên `logic.js`: chỉnh giờ tới rồi lui lại thì lặp mãi được ba thứ: bế quan (mười lần là 120 linh thảo và hơn một tiểu cảnh giới), cây trong dược viên (ba lần là quá vạn năm), sạp phường thị có hàng lại.
- Thêm `st.gio`: giờ muộn nhất từng thấy. Mọi chỗ dùng giờ (`beQuan`, `grow`, ngày của sạp, nhiệm vụ, giới hạn) lấy `max(st.gio, giờ máy)`. Lui giờ thì mọi thứ đứng yên cho tới khi giờ thật đuổi kịp.
- Khi có mạng, lấy giờ thật từ đầu `Date` của lần tải `ban.js` (main.js đã tải sẵn). Lệch giờ máy quá 10 phút thì dùng giờ mạng, và kéo `st.gio` về giờ mạng nếu nó đang ở tương lai, để người lỡ chỉnh giờ không bị kẹt.
- Ngày mới chỉ tính khi chuỗi ngày lớn hơn ngày đã lưu, không phải khác ngày đã lưu.

**Cách đo chung**
- `node tu-web/do-kho/choi.js 1 2 0.8 50 0 1`, chạy lại cùng lệnh là chơi tiếp. Đổi luật thì xóa `do-kho-s_*` trong thư mục tạm trước. Chơi tới đỉnh mất khoảng năm phút máy.
- Máy tiêu linh thạch thừa vào chiêu mộ như người biết tính; `TUYEN=0` là người không biết. `LOGIC=<đường dẫn>` để thử bản `logic.js` khác.
- Báo số giờ tính cả nghỉ, kèm tên cảnh giới. "Lên đỉnh" nghĩa là Hóa Thần đại viên mãn. Dược viên, tháp, độ khó cao chưa tính.

## 22. Giao diện: cập nhật lớp tu tiên sau khi soát bản 54 (10:15, 01/01/2027), làm nhanh vì chỉ một lệnh

- Lắp: `python -X utf8 tu-web/giao-dien/lap.py`, không phải sửa mã.
- **Bốc bảo trên máy thấp**: ở 375x667 nút "Bốc một món" chui xuống dưới thanh điều hướng. Nguyên nhân là ngưỡng `max-height:660px`, trong khi Safari trên iPhone thường còn cao khoảng 664. Lớp mới dùng ngưỡng 730px. Màn mới sau này cũng nên lấy 730px và thử ở 375x664.
- **Độ kiếp**: tên, mạng, khiên, đợt và chữ báo giờ cùng kiểu với các màn khác.
- Luyện đan, Luyện khí: mục đang chọn theo kiểu chung. Món vừa nhặt không còn nằm trong viên thuốc. Nút "Về bản chơi thật" gọn một dòng.
- **Nhẹ hơn**: nhịp sáng ở nút nhận thưởng, Điểm danh, Nhiệm vụ ngày và huy hiệu đang sáng trước đây đổi `filter`, `box-shadow`, `background-size` liên tục nên máy phải tô lại từng khung. Giờ chỉ đổi `transform` và `opacity`. Hiệu ứng lặp mới cũng nên chỉ dùng hai thứ này.

## 20. Giao diện đậm chất tu tiên, đồng bộ mọi màn (08:50, 01/01/2027), làm trước các mục còn lại vì lắp bằng một lệnh

**Bên web kiểm ở bản 51: đạt.** Đã xem sảnh, nhân vật, túi đồ, bảng món, đội, phường thị, động phủ, hành trình, cài đặt: đồng bộ, không phải cuộn. Việc nhỏ: khi bật chế độ thử, chữ "Chế độ thử" đè lên thẻ đầu ("Mua", "Đồng hành"); tên Chung Vệ Nương sát tên Mặc Thải Hoàn.

Người chơi viết: "bạn có thể cải thiện giao diện nhé, thiệt là đẹp, thiệt là tu tiên" và "nên đồng bộ giữa tất cả các giao diện trong game cho giống chủ đề đừng lạc quẻ nha".

- Lắp: `python -X utf8 tu-web/giao-dien/lap.py`. Chi tiết: `tu-web/giao-dien/LAP.md`, ảnh trước và sau: `tu-web/giao-dien/xem/`.
- Cập nhật 09:30: đủ bộ hoa văn vẽ riêng (huy hiệu đồng khảm ngọc trắng, ngọc bài viền mây, góc bảng chạm đồng), đã thử khớp với bản 50, gồm cả màn vẽ phù và phù trong trận. Ai lắp trước giờ này thì chạy lại đúng lệnh trên.
- Từ nay màn hình mới nào cũng theo `tu-web/giao-dien/QUY-TAC.md`.
- Đã gồm viền đỏ của mục 1, và giữ nguyên cách chạm nhận thưởng mới của mục 16 (bản 50), chỉ đổi chữ "Nhận" sang thư pháp.

## 1. Nút gây mất đồ trông như nút quay lại (08:00, 01/01/2027)

**Bên web kiểm ở bản 47: đạt.** Đã bấm thử Dung luyện, Thả đi, bảng xác nhận Thả đi, Bán ở bảng xem món và Reset: hình đúng nghĩa, viền đỏ rõ. Chưa bấm Xóa tiến trình và Bán món thường cuối trận.

Người chơi viết: "những cái như dung luyện hay thả, đổi thành hình khác đi, để như hình quay lại dễ hiểu lầm quá, nên để viền đỏ hay gì kiểu để nhận biết nó là nguy hiểm"

Cần làm: mọi nút làm mất đồ hoặc mất linh thú có hình nói đúng việc nó làm, và có viền đỏ. Hình mũi tên trái `lui` chỉ dùng cho việc quay lại.

Hai nút được nêu tên, đều trong `game/main.js`:

- **Thả đi**, màn thông tin linh thú (`petSheet`, dòng 532): đang dùng `ic('lui')`, giống hệt nút Quay lại ở góc trên của chính màn đó (`hinhSheet`, dòng 510). Gợi ý: hình linh thú chạy ra khỏi vòng, hoặc vòng xích đứt.
- **Dung luyện**, màn Cường hóa (`cuongSheet`, dòng 391): đang dùng `ic('len')`, hai mũi tên lên, giống nút Lên cấp và Cho ăn. Nút này nuốt mất một món đồ khác. Gợi ý: lò lửa nuốt món đồ.

Hai nút này đều vẽ bằng `vongN` (dòng 497), nên thêm một kiểu "nguy hiểm" viền đỏ vào đó là dùng được cho cả hai.

Các nút cùng loại, nên đánh dấu đỏ cho đồng bộ (bên web tự rà trong code, người chơi chưa nêu tên):

- Nút xác nhận **Thả đi** (`freeok`, dòng 874) và **Xóa** toàn bộ tiến trình (`resetok`, dòng 907): đang mang kiểu `big` của nút chính, nên nút nguy hiểm lại nổi hơn nút Giữ lại.
- **Chơi lại từ đầu** trong Cài đặt (dòng 588).
- **Đổi ... món lấy ...** ở Dọn túi và Bán đồ (`clgo`, dòng 379), **Bán** ở bảng xem món (`sell1`, dòng 687), **Bán ... món thường** cuối trận (`banrac`, dòng 775).

Nút **Reset** chỉ số (`respec`, dòng 185) hoàn lại đủ nên không cần viền đỏ, nhưng hình `xoay` là mũi tên vòng, cũng dễ hiểu thành quay lại. Nên đổi hình.

## 2. Màn Thành tựu khó hiểu, khó hình dung (08:02, 01/01/2027)

**Bên web kiểm ở bản 47: đạt.** Tám hàng vừa một màn, nhận liên tục tới hết thì số chờ nhận, bậc và thứ tự đều đúng, xong năm bậc thì mờ và xuống cuối. Kiểu nút Nhận làm theo mục 16. Một chữ nên đổi: "Kỷ lục các map cộng lại 5 đợt" khó hiểu và dài hai dòng, đổi thành "Vượt tổng 5 đợt ở các map".

Người chơi viết: "hệ thống thành tựu khó hiểu khó hình dung ghê"

Chỗ sửa: `tuuSheet` trong `game/main.js` (dòng 221), dữ liệu `TTUU` trong `game/logic.js` (dòng 666), kiểu dáng `.hh9` trong `game/giao-dien.css` (dòng 321).

Vì sao khó hiểu (bên web mở thử màn này và xem code):

- Tám huy hiệu chỉ ghi tên chữ Hán Việt như "Đồ ma", "Vấn đạo", "Tàng bảo". Phải làm gì, được bao nhiêu rồi và thưởng gì chỉ hiện ở một dòng nhỏ dưới đáy, sau khi chạm từng cái.
- Hình không nói lên việc cần làm. "Đồ ma" (hạ trùm) là một mũi tên chéo. "Vấn đạo" và "Dược nông" ra cùng một hình hoa sen, vì `I9.cay` gọi hình `moc` không có trong `I` nên rơi về `sen`.
- Huy hiệu nhận được thưởng chỉ sáng viền vàng, không có chữ "Nhận". Chạm vào là nhận luôn, dễ không biết mình vừa nhận gì.
- Năm hình thoi nhỏ là năm bậc, nhưng không có chỗ nào nói vậy.

Cách sửa đề nghị (của bên web, không phải lời người chơi):

- Mỗi thành tựu là một hàng, không đóng khung, cả tám hàng vừa một màn hình, không cuộn. Trái là hình, giữa là việc cần làm với thanh tiến độ, phải là phần thưởng.
- Chữ chính là việc cần làm, nói thẳng: "Diệt 1.000 quái", "Hạ 10 trùm", "Có 5 đồng hành". Tên "Sát phạt", "Đồ ma" để chữ nhỏ mờ hoặc bỏ. Câu này có sẵn trong `note`.
- Thanh tiến độ kèm số: `320/1.000`. Riêng "Vấn đạo" đang đếm cấp (1, 14, 18...), nên ghi cảnh giới hiện tại và cảnh giới cần đạt thay cho số.
- Phần thưởng là hình linh thạch (`mx(0)`) và Chiêu Hiền Lệnh (`mx(3)`) kèm số, không viết thành câu.
- Ba trạng thái nhìn là biết: **nhận được** thì lên đầu, hàng sáng, có nút "Nhận"; **đang làm** thì thanh chạy dở; **xong cả năm bậc** thì xuống cuối, mờ đi, có dấu tích. Không có thành tựu nào bị khóa nên không cần trạng thái khóa.
- Ghi bậc bằng chữ ngắn "Bậc 2/5". Dòng "0/40 huy hiệu" trên đầu đổi thành số phần thưởng đang chờ nhận, ví dụ "4 phần thưởng chờ nhận".
- Hình thật, rõ nghĩa cho từng việc: quái, đầu trùm, sét, bản đồ, đài sen, hai người, rương đồ bộ, cây thuốc. Có thể dùng lại ảnh quái, trùm, rương, linh thảo đang có trong game.

## 16. Nút "Nhận" ở màn Thành tựu xấu (08:18, 01/01/2027), làm trước mục 3 vì nhỏ

**Bên web kiểm ở bản 51: đạt.** Chạm phần thưởng là nhận, lên bậc ngay, nhìn rõ món nào nhận được. Màn Nhiệm vụ ngày gọn; chưa bấm nhận ở đó và ở Điểm danh vì chưa đủ điều kiện.

Người chơi gửi ảnh chụp màn Thành tựu mới (bản 47) và viết: "cái nút nhận xấu thế hả"

Chỗ sửa: cột phải trong `tuuSheet` (`game/main.js`, dòng 224), kiểu dáng `.q7 button` và `.tt7>.ok` trong `game/giao-dien.css` (dòng 417 tới 421).

Thấy gì trong ảnh:

- Nút là hình bầu dục xanh lá dày, dính sát vào hình linh thạch và con số ở trên, nặng hơn mọi thứ khác trên màn.
- Bốn hàng nhận được nằm trên một mảng xám liền nhau, mép trên và mép dưới cắt thẳng. Nền `.tt7>.ok` chỉ mờ dần ở hai bên trái phải.

Cách sửa đề nghị (của bên web, không phải lời người chơi):

- Bỏ nút bầu dục. Phần thưởng chính là chỗ bấm: linh thạch to hơn, con số bên cạnh, quầng vàng dịu phía sau, chữ "Nhận" nhỏ màu vàng ở dưới, không khung không nền.
- Vùng bấm rộng và cao ít nhất 44 px, cả trên máy màn thấp (`max-height:660px` đang cho 34 px).
- Chạm thì linh thạch bay lên, hàng chuyển sang bậc kế tiếp.
- Mảng xám đổi thành quầng sáng rất nhẹ cho từng hàng, mờ dần cả bốn phía, không thấy mép.
- Hàng chưa nhận được giữ như hiện tại.

Các nút nhận khác (đã rà trong code): chỉ màn Thành tựu có nút bầu dục này. Nhiệm vụ ngày (`dailySheet`) chạm thẳng vào vòng tròn, Điểm danh (`ddSheet`) dùng nút chữ `go`, Sổ sưu tập không có nút nhận. Nên dùng chung quầng vàng và chữ "Nhận" nhỏ cho Nhiệm vụ ngày và Điểm danh để ba màn cùng một kiểu.

# Độ khó và độ dài, làm sau mục 16 và 8, trước mục 3 và 15 (08:55, 01/01/2027)

Người chơi viết: "thêm tính năng tìm bug, tìm tính năng mới, nhưng đừng quá tạp nham, game phải hấp dẫn, chơi khó càng lâu càng tốt".

Bên web cho máy tự chơi bốn lần từ Phàm Nhân tới Hóa Thần hậu kỳ bằng `game/logic.js` bản 48 (kiếm, cung, thương; khéo và vụng), cộng 45 giây nghỉ giữa hai trận. Máy không dùng dược viên, tháp, phường thị, độ khó cao, nên số giờ là ước lượng. Công cụ ở `tu-web/do-kho/`, sửa xong chạy lại để so.

| Cảnh giới | Mất bao lâu | Nhận xét |
|---|---|---|
| Luyện Khí | khoảng 1,5 giờ | tốt, trận nào cũng mạnh lên |
| Trúc Cơ | khoảng 5,5 giờ | tốt |
| Kết Đan | khoảng 9 giờ | sức gần như đứng yên giữa hai lần đột phá |
| Nguyên Anh | khoảng 19 giờ | nửa sau trống, không còn gì để nâng |
| Hóa Thần tới hậu kỳ | khoảng 14 giờ | khoảng 9 trên 10 trận không mạnh thêm |

Tổng hơn 50 giờ là đủ dài. **Đừng kéo dài thêm bằng cách tăng số đan.** Cái thiếu là trận đánh phải cần tay chơi, và trận nào cũng có cái để được.

## 19. Hiểm địa, Tuyệt địa chưa đáng đánh

**Bên web kiểm ở bản 57: đạt.** Cùng nhân vật, tu vi mỗi giờ so với Thường: Hiểm địa hơn khoảng 30%, Tuyệt địa hơn 80 tới 90% (đo ở Huyết Sắc và Loạn Tinh Hải, người vừa lên cảnh giới, map thấp hơn một bậc). Giới hạn ngày vẫn chặn phần này, nên không làm game ngắn đi.

- Cho máy luôn chọn độ khó cao nhất có thể thì tới Nguyên Anh vẫn mất gần 18 giờ, không nhanh hơn đánh Thường (khoảng 16 giờ). Linh thảo không được nhân theo độ khó (`kill`, dòng `this.herb +=`), còn đan từ thủ lĩnh chỉ tăng tỉ lệ nên dễ chạm trần.
- Cần làm: linh thảo và số đan cũng nhân theo `gain` của độ khó. Trùm Tuyệt địa chắc chắn rơi một món đồ bộ. Người đánh giỏi phải lên nhanh hơn người đánh Thường khoảng một phần tư thời gian.

# Việc cải thiện, mục 3 tới 15 (08:13, 01/01/2027)

Bên web chơi thử bản 46 trên máy giả lập cỡ iPhone rồi liệt kê. Người chơi xem danh sách và viết: "thêm vào task cho local đi". Xếp từ đáng làm nhất, làm lần lượt từ trên xuống. Cách sửa là đề nghị của bên web.

Muốn thấy lại các màn sau này: Cài đặt, bật Chế độ thử, chọn Cảnh giới.

## 4. Truyện thiếu tranh

**Bên web kiểm ở bản 48: đạt phần nền.** Cảnh đầu hiện đúng làng quê.

- Thấy gì: 11 trong 98 cảnh có tranh riêng (`Truyen.pic` trong `game/story.js`), 45 cảnh của Nam Cung Uyển chưa có cảnh nào. Cảnh đầu kể về thôn nghèo mà nền là sảnh.
- Bản 47: đã có 21 cảnh có tranh, 3 cảnh của Nam Cung Uyển. Nền tạm cho các cảnh còn lại thì chưa đổi.
- Cần làm trước: trong `story()` (`game/main.js`), cảnh không có tranh đang dùng ảnh `bgs`. Đổi sang tranh vùng đất của cảnh đó, chính là tranh ở màn chọn map. Tranh riêng vẽ dần sau.

## 5. Người mới không được chỉ cách chạy

**Bên web kiểm ở bản 48: đạt.** Bàn tay và chữ "Kéo để chạy" hiện ở trận đầu.

- Thấy gì: vào trận đầu không có gì báo phải kéo ngón tay để chạy. Đứng yên thì chết sau 27 giây.
- Cần làm: trận đầu hiện hình ngón tay kéo, chữ thật ngắn, tắt ngay khi người chơi kéo lần đầu, không hiện lại.

## 6. Loạn Tinh Hải không giống biển

**Bên web kiểm ở bản 49: đạt.** Nhìn là biết bãi biển.

- Thấy gì: nền trận là đất và cỏ, gần như Thiên Nam, trong khi tranh chọn map là biển đảo.
- Cần làm: nền cát ướt, san hô, vũng nước (`game/img/d_lt.webp`). Vẫn phẳng, nhìn từ trên, ít tương phản. Xem trước bản `lt-dat` mới trên Drive (phần "chép lại vật và nền đất của 7 vùng" trong `DANH-SACH.md`), có thể đã đủ.

## 7. Nhân vật chính bị chìm khi đã mạnh

**Bên web kiểm ở bản 48: đạt.** Vòng lửa mờ hơn, đồng hành đứng tách ra.

- Thấy gì: vòng lửa luôn bao quanh người, kiếm khổng lồ phủ màn hình, sáu đồng hành nhỏ và hay dồn một cục.
- Cần làm: vòng lửa mỏng và mờ hơn, đồng hành đứng tách nhau. Không cắt bớt hiệu ứng để lấy độ mượt.

## 8. Lời thoại đè lên nhân vật ở sảnh

**Bên web kiểm ở bản 51: đạt.** Câu nói đã nằm dưới nút Xuất trận, không đè thương.

**Bên web kiểm ở bản 49: chưa đạt một chỗ.** Lời thường ngày đã nằm dưới nút, tốt. Câu nói ngay sau khi chọn hệ vũ khí (`noi9`, `V.loi.chon`) ở người mới vẫn nằm trên cao, đè mũi thương. Cho câu này xuống cùng chỗ.

- Thấy gì: chữ nằm ngang tóc Nam Cung Uyển và ngang mũi thương của Hàn Lập.
- Cần làm: dời xuống dưới chân, trên nút Xuất trận. Không che góc trên bên trái.

## 9. Màn Chí bảo chật

**Bên web kiểm ở bản 48: đạt.**

- Thấy gì: lửa của Hư Thiên Đỉnh che dòng giá "Luyện bậc 6" của Phong Lôi Sí.
- Cần làm: giãn ba món ra, rút ngắn chữ, vẫn vừa một màn. Chỗ sửa: `baoSheet` trong `game/main.js`.

## 10. Mười cuốn công pháp nhìn như nhau

**Bên web kiểm ở bản 48: đạt.**

- Thấy gì: cùng một quyển sổ đổi màu, không đoán được cuốn nào làm gì.
- Cần làm: mỗi cuốn một bìa theo công dụng. Trong lúc chờ ảnh, đặt một biểu tượng công dụng lên bìa.

## 11. Bốc bảo sơ sài

**Bên web kiểm ở bản 48: đạt.**

- Thấy gì: linh thạch ba phẩm là hình năm cạnh phẳng, nửa dưới màn trống.
- Cần làm: dùng ảnh đá thật, bày vài món có thể trúng ở phần trống. Giữ tỉ lệ đang hiện. Chỗ sửa: `vPt` trong `game/main.js`.

## 12. Túi đồ quá nhiều nút

**Bên web kiểm ở bản 48: đạt.**

- Thấy gì: ba hàng nút và bộ lọc nằm trên mười món đồ, phần dưới danh sách lại trống.
- Cần làm: gom bộ lọc vào một nút, lấy chỗ đó hiện thêm đồ. Chỗ sửa: `vTui` trong `game/main.js`.

# Ý tưởng, làm sau khi xong các mục trên

## 13. Màn thua chỉ đường đi tiếp

**Bên web kiểm ở bản 48: đạt.** Hiện đúng con đã hạ và nút gợi ý.

Nói bị con gì hạ và nên nâng gì trước, có nút bấm tới luôn. Chỗ sửa: `result` trong `game/main.js`.
