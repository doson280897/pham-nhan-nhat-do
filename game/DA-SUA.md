# Đã sửa

Trả lời `tu-web/LOI-CAN-SUA.md`, theo số mục ở đó.

## Laptop báo: bàn giao, laptop nghỉ
- 16:32, 01/01/2027. Đã dừng việc, tắt lịch mỗi tiếng và phần canh ảnh. Laptop tắt máy sau lần đẩy này. Từ đây bên web giữ `game/`, laptop không còn thay đổi nào chờ đẩy.
- Laptop làm xong từ bản 61 tới 91 (chi tiết từng bản ở dưới): đồ mặc và khung chạy thật, chọn map, trận kỳ, co giãn màn hình, tải sẵn trận, nhặt gì lưu luôn, điểm danh mở lại được, tải toàn bộ tài nguyên, Đại yêu, cây đá và tám trùm vẽ lại, tranh truyện, hết khựng.
- Dở dang: chỉ có khôi lỗi, người chơi đã bỏ. Chưa từng lên bản nào, không cần dọn gì trong `game/`.
- Bản 92 laptop mới lấy về, chưa chạy thử lại.
- Chưa thử trên iPhone thật: điều khiển (30), giật màn hình (28), tải hết rồi chơi khi mất mạng (32), tắt ứng dụng giữa trận rồi xem túi (25).
- Công cụ chỉ có ở laptop: đóng gói đất, cây đá, quái đứng, trùm, dáng người trong trận, tách nền, và bộ mô phỏng nhịp cày. Bên web có `len-ban.py`, `dong-buoc.py`, `soat.js`, các script trong `do-kho/`. Lên bản thì nhớ chạy `len-ban.py` để dấu ảnh và danh sách tải không cũ.

## Bên web báo
- Người chơi cho laptop nghỉ lúc 16:23, 01/01/2027. Từ bản 91 bên web sửa game.

## Bước đi thật của quái và đồng hành, bản 92
- Tên cướp và sói ở Thiên Nam, Tống Mông và Ngân Nguyệt có khung bước đi riêng. Con nào chưa có khung thì đi như cũ. Chân chạy theo quãng đường, đứng lại thì về hình đứng.
- Đóng khung mới: `python3 tu-web/cong-cu/dong-buoc.py <thư mục ảnh>`, nó tự dò cỡ và chỗ đặt cho trùng hình đứng, ghi vào `buoc.js` và `img/buoc_<tên>.webp`. Trận chỉ tải khung của vùng đang đánh và người đang ra trận.

## Mốc Kết giao và sáu tranh truyện, bản 91
- Mục 40: mốc cuối "Kết giao" là 27 đồng hành, không còn là 28. Thử bản lưu đủ 27 người: nhận được quà, bốn mốc trước giữ nguyên.
- Thay tranh 306c, 307c, 404c, 406c, 608c và 209c (bản vẽ lại lần hai, hết mảng xám).

## Chơi thử một vòng, bản 91
- Gặp và sửa: mở mục Đội, lúc máy đang bận, tên và cấp người đứng trước nằm đè lên nút Chiêu mộ một lúc rồi mới về đúng chỗ. Nay xếp chỗ xong mới vẽ ra. Sửa một dòng trong `san.js` (file của mục 28): trong `MutationObserver` gọi dựng lại ngay, không đợi khung sau; cách đo chiều cao và cầu chì giữ nguyên.
- `soat.js` mọi màn, mười cỡ máy, gồm hai cỡ mở từ màn hình chính (kiểu iOS báo thiếu chiều cao): từ 30 chỗ chồng nhau còn 0, không giật.
- Chơi cấp 3 và cấp 24 tới lúc thua, xem bảng cuối, đồ vào túi: không lỗi. Cấp 28 cả bốn hệ, 30 giây mỗi hệ: khung dài nhất 20, 19, 29, 27 mili giây, không khung nào quá 35.

## Tranh truyện, bản 90
- Thay 13 tranh bản vẽ lại, hết nửa dưới đen: 101c 101d 103c 104c 104d 105c 106c 110c 203c 204c 303c 304c 304d.
- **209c bản mới hỏng** (vùng sáng dưới chân thành mảng xám phẳng): giữ bản cũ, cần vẽ lại.

## Tám trùm vẽ lại, lời thoại trong trận, bản 89
- Lắp tám trùm mới trên Drive vào trận, hình nhỏ và màn Đại yêu: không còn mảng đất dưới chân. Bỏ luôn lớp làm mờ phần chân ở màn Đại yêu (trước đây để che mảng đất đó).
- Gặp thêm khi soi: câu nói của trùm đè lên nút tự tung. Nay lời thoại nằm trên hai hàng nút chiêu, bên phải cột phù.
- Thử (`thu/tam-trum.py`, `thu/chon-chieu.py`): chụp đủ tám trùm ở cả hai chỗ, không lỗi mã; lúc chọn chiêu không đè nhau ở mười cỡ máy.

## Mục 24, phần sót: khung 70 mili giây, bản 88
- Tìm ra: món đồ đầu tiên rơi trong trận làm máy giải nén cả tấm `mon.webp` ngay trong khung đó. Linh thảo đầu tiên cũng vậy với `vuon.webp`. Nay ba tấm `mon`, `mats`, `vuon` được giải nén sẵn ngoài luồng vẽ. Không bớt hiệu ứng nào.
- Đo trên laptop (`thu/khung.py`, 32 giây mỗi hệ, cấp 21, khoảng 1.800 khung): khung dài nhất kiếm, cung, thương, quạt từ 80, 70, 63, 71 còn **35, 24, 22, 28 mili giây**. Khung trên 35: kiếm còn 1 khung vừa quá 35, ba hệ kia không có. Ba hệ đạt, kiếm sát mốc.
- Giá phải trả: khoảng 17 MB bộ nhớ trong trận cho tấm `mon` đã giải nén. Chưa đo trên iPhone.

## Mục 39 (túi đầy mất món thưởng Đại yêu), bản 87
- Món có dấu tuần nay được giữ như thần binh: túi đầy thì bỏ món khác. "Chọn nhanh" lúc dọn túi, ghép và dung luyện ("Nâng nhanh hết") không đụng tới nó. Muốn bỏ thì tự tay bán từng món.
- Thử (`thu/tuan.js`): túi 60 món bộ, thắng mười tuần khác nhau, còn đủ mười món, rồi bấm ghép hết, dung luyện hết vẫn đủ mười.
- Máu trùm theo số bên web: Kết Đan `4,6e7`, Nguyên Anh `2,15e8`. Laptop không đo lại.
- Người đã mất món ở bản 80 tới 86 thì không lấy lại được, tuần này đã tính là nhận rồi.

## Mục 23, phần sót: vào trận ngay khi mạng chậm, bản 86
- Mỗi trang phục trong trận một tấm riêng (`than_<tên>.webp`, khoảng 30 KB) thay cho tấm chung 1,5 MB. Trận chỉ đợi hình phải có mới đánh được; hình đồ nhặt và hình vẽ tay dự phòng tải ngay sau khi trận chạy. Gói tiếng ngắn 1,5 MB nhường mạng cho tới khi vào trận, nên mấy giây đầu có thể chưa có tiếng.
- Màn chọn map chỉ tải map đang xem và hai map bên cạnh, các map xa đợi 2,5 giây.
- Đo trên laptop, mạng giả 9 Mbps, mở game rồi bấm vào trận ngay: cấp 10 từ 9,5 giây, 10,0 MB còn **4,6 giây, 5,3 MB, đạt**. Cấp 28 đủ sáu đồng hành còn **6,1 giây, chưa đạt 5 giây**: mạng xong khoảng giây thứ 3,4, phần còn lại là dựng hình.
- Nhờ bên web để ý lúc vuốt thật nhanh qua nhiều map ngay khi vừa mở, tranh map xa có thể hiện trễ khi mạng chậm.

## Cây đá, cỏ và quái mới, bản 85
- Bảy vùng (trừ Thiên Nam) thêm một kiểu cỏ và một kiểu đá nhìn từ trên, nên mặt đất bớt lặp. Đã soi từng món trên nền của vùng.
- Thay hình ba quái: sư tử đá Côn Ngô Sơn, rắn biển Loạn Tinh Hải, cóc lửa Trụy Ma Cốc. Bản mới không còn mảng đất dính dưới chân.
- Xem ở: vào trận từng vùng, và Sổ sưu tập.

## Mục 37 (quái bị chém đôi), bản 84
- Vết cắt trong `bodies()` của `canh.js` nay chéo 17 độ, gợn không đều, mép mờ dần, có vệt sáng mảnh lúc đầu. Hai nửa dựng một lần cho mỗi hình (khoảng 1 tới 3 mili giây trên laptop) rồi dùng lại.
- Dừng hình ở năm thời điểm với tên cướp, sói và rắn: không còn cạnh thẳng nào. Chưa thử trên iPhone thật.

## Mục 26, chỉnh độ khó sau số đo của bên web, bản 83
- Máu trùm: Kết Đan `6,6e7` (gấp 2,4 lần bản 78), Nguyên Anh `2,7e8` (gấp 1,9), Hóa Thần giữ nguyên. Máy chơi chỉ số sau mục 33 mạnh hơn số laptop dùng lúc đầu, bên web nói đúng.
- Đứng yên quá 4 giây thì đòn nào của đại yêu cũng đau gấp 1,8 lần.
- Đo bằng cách của `do-kho/dai-yeu.js` với bản lưu máy chơi sau mục 33 (bốn hệ): cuối Kết Đan né thắng 19/30, đứng 0/15; cuối Nguyên Anh né 20/40, đứng 0/20. Hóa Thần không đo lại, chỉ có số 9/20 của bên web và 48% của laptop ở bản 78; từ đó ba luật đổi hệ số một chút (Phệ Huyết khó hơn, hai luật kia dễ hơn).

## Mục 32, chỗ sót khi mất mạng, bản 82
- `tai.js`: đã ngắt thì không báo số MB nữa, nên chữ "Mất mạng, đã giữ phần tải rồi" và "hết chỗ trống" không bị đè.
- `sw.js`: mọi file dưới `img/` và `am/` (kể cả `img/*.json`) tìm theo dấu như ảnh; file khác khi mất mạng tìm bỏ qua dấu. `thu/tai-het.py` có thêm hai bước kiểm: chờ 2,5 giây sau khi mất mạng chữ vẫn còn, và đọc được `img/*.json` khi tắt máy chủ.
- Chưa thử trên iPhone thật.

## Mục 38 (màn Chí bảo), bản 82
Chạy `lap.py`, `soat.js --man bao` báo sạch ở mười hai cỡ máy.

## Mục 36 (bảng chọn chiêu đè nút) và màn Chí bảo, bản 81
- Lúc chọn chiêu, nút chiêu và hàng phù ẩn đi, chọn xong hiện lại. Dùng đúng dòng CSS của bên web. Đo ở mười cỡ máy, cấp 5 và cấp 28 đủ năm chiêu, bốn phù (`thu/chon-chieu.py`): không chỗ nào chạm nhau.
- Màn Chí bảo từ bản 77 thêm một dòng nên chữ đè lên món dưới (lỗi của laptop, `soat.js` báo 15 chỗ). Nay số sát thương thật nằm luôn trong câu mô tả thay cho phần trăm công, hết đè ở mọi cỡ.
- Chưa thử trên iPhone thật.

## Mục 26 (trùm tuần), bước 2 trên 2: màn hình và thưởng, bản 80
- Hành trình có mục **Đại yêu** (từ Kết Đan): hình lớn của trùm tuần này, luật của tuần, thưởng, nút Khiêu chiến. Trong trận có đếm ngược ba phút và thanh khiên. Hạ rồi thì có dấu ấn trong Sổ sưu tập, trang Trùm. Món thưởng có dấu tuần ở góc.
- Đã thử trên laptop (`thu/dai-yeu.py`): Trúc Cơ chưa thấy, hết giờ là thua và không được gì, thắng lần đầu có thưởng, thắng lần hai cùng tuần không có thêm, lưu rồi mở lại còn nguyên. Xem ảnh ở 375x664 và 440x796.
- **Nhờ bên web thử:** đánh tay thật ở cuối Kết Đan và cuối Nguyên Anh xem ba phút có vừa không. Số đo ở bước 1 là của máy chơi, không phải người.

## Tranh truyện, bản 79
Đã soi và lắp: `106d 203d 209d 303d 306d 307d 404d 406d 608d 610d`, thay `805c` bằng bản vẽ lại. `803d` bản đầu hỏng, đã lắp bản vẽ lại lúc 14:45. Xem lại ở Hành trình, Cốt truyện.

## Mục 26 (trùm tuần), bước 1 trên 2: luật, bản 78
- Chỉ có luật trong `logic.js`, **chưa hiện nút cho người chơi**. Mỗi thứ hai đổi một trong tám trùm và một trong năm luật, 40 tuần mới lặp. Ba phút, máu và công theo cảnh giới.
- Thắng lần đầu trong tuần: một Pháp bảo có dấu tuần, 5 Canh Tinh, một dấu ấn. Không có linh thạch, đan, linh thảo. Thua không mất gì.
- Đo bằng bản lưu của máy chơi, 80 trận mỗi cảnh giới: cuối Kết Đan né thắng 73%, cuối Nguyên Anh 61%, cuối Hóa Thần 48%; mới vào mỗi cảnh giới 0%; đứng yên 0 trên 120. Cuối Kết Đan còn dễ hơn mốc 2/3 một chút.

## Mục 33: chí bảo, linh thú, đòn vũ khí mạnh hơn, bản 76 (bên web sửa)
- `logic.js`: lắp `va-muc-33.py`. Câu mô tả chí bảo ghi thêm phần trăm công mỗi đòn.
- `main.js`: màn linh thú có dòng "Cắn N% công".
- Đã thử: bản lưu cũ ở đỉnh Hóa Thần mở bình thường, lực chiến không đổi; đánh thật đợt 8 Tiểu Cực Cung, chí bảo khoảng 17 tới 19% sát thương, linh thú 14%. Hiệu ứng giữ cỡ cũ cho đỡ rối mắt. Chưa thử trên iPhone thật.
## Mục 32 (tải toàn bộ tài nguyên), bản 77
- Cài đặt có dòng "Tải toàn bộ tài nguyên" kèm số MB còn thiếu thật. Bấm thì màn tải phủ kín, có thanh, số MB và nút Dừng; xong tự nạp lại game. Mã ở `game/tai.js`, danh sách `game/tai.json` do `thu/so-anh.py` ghi lúc đẩy. Nhạc và giọng nay cũng cất theo dấu trong `anh.json`, `sw.js` phục vụ cả `/am/`.
- Đo trên laptop (máy chủ thử riêng, `thu/tai-het.py`): tổng 70,8 MB; dừng một lần, mất mạng một lần rồi tải tiếp thì tổng byte là 101,4%; có đủ rồi vào trận tải thêm 0 byte hình và tiếng; tắt máy chủ rồi mở lại vẫn đánh được cả tám vùng, đọc được nhạc và giọng; đổi một hình thì chỉ tải đúng hình đó, bản cũ bị xóa; file 404 bị bỏ qua; hết chỗ thì báo và thoát được. Bản lưu không đổi.
- Chưa đo bộ nhớ trên iPhone. Mỗi lúc chỉ giữ tối đa bốn file, file lớn nhất 1,5 MB.
- **Nhờ bên web thử trên iPhone thật:** tải trong app ngoài màn hình chính, bật chế độ máy bay, mở lại và đánh một trận.

## Mục 33, phần thêm ở bản 77
- Hai bên cùng chạy `va-muc-33.py`; gộp lại chỉ giữ một lần nhân, `logic.js` giống bản 76 của bên web, chỉ thêm hai hàm tính số để hiện.
- Màn Chí bảo ghi sát thương mỗi đòn và số của bậc kế. Dòng "Cắn N% công" của linh thú ghi thêm số thật mỗi cú. Hiệu ứng giữ cỡ cũ theo bên web.
- **Lỗi do mục 33 ở bản 76, đã sửa:** máu quái tăng thêm theo vùng làm Trấn Yêu Tháp tầng 41 chỉ còn 62% máu tầng 40. Nay trên tầng 40 khu nào cũng dùng hệ số của vùng cuối.
- Chạy `choi.js 1 0 0.8` trên laptop: Trúc Cơ 1,2 giờ, Kết Đan 3,7, Nguyên Anh 9,0, khớp số của bên web. Mới chạy hệ kiếm, chưa tới Hóa Thần.

## Tranh truyện, bản 77
Lắp 15 tấm, đã soi: `606d 701c 701d 702c 702d 703c 703d 705c 705d 707c 801c 801d 802c 805c 805d`.

## Mục 35 (đồng hành trong trận), bản 75
- Lắp xong. Xem ảnh trận ở 440x796 và 375x664, đội 1 người và 6 người: nhân vật chính không bị che, rương vẽ trên cùng, vòng lửa nằm dưới đất, quầng và kiếm dưới chân nhạt đi nhưng còn đủ.
- Lúc đông quái, đồng hành đứng cách nhau rõ hơn. Chưa đo lại số khung trên iPhone.
- `va-san.py` nay báo không khớp ở một chỗ của màn Đội (`k0 = ...`) vì mục 34 đã thay đoạn đó; nó không ghi gì nên không hại.

## Mục 34 (màn Đội vẽ lại), bản 75
- Lắp đủ năm lệnh. `soat.js`: "Sạch hết" cả 12 cỡ, có chụp ảnh; đã xem 375x667, 440x796 và 1366x650.
- Hào quang cảnh giới giữ theo bản 74 của bên web, không bị đè lại.

## Mục 30 phần B: đã thử, bỏ
- Sau lớp sương và hạt nhiễu còn vẽ thanh máu trùm, tên trùm, mũi tên chỉ đường, cần điều khiển, chữ báo và chớp sáng. Đưa sương và hạt ra lớp nằm trên `#cv` thì những thứ này bị phủ mờ. Muốn giữ đúng phải thêm một lớp nữa cỡ cả màn cho chúng, tức lại tô và ghép đủ màn như cũ.
- Cắt nền và hạt nhiễu vừa khít màn: hình không đổi nhưng gần như không nhanh hơn. Đo 60 khung ở 1320x2868, ba lượt: nền 4,4 tới 5,7 ms so với 4,2 tới 4,4; cả nền và hạt 9,7 tới 10,2 ms so với 9,6 tới 10,3. Phần lòi ra ngoài màn vốn không bị tô.
- Chưa đo được trên iPhone thật.

## Mục 31 (giao diện dịu mắt, khung máy tính), bản 73
- Chạy đủ bốn lệnh. `soat.js`: lượt đầu "Sạch hết" ở mọi cỡ. Lượt hai báo bốn chỗ "Trần Xảo Thiến × Chiêu mộ" ở hai cỡ 375, là báo nhầm đã gặp từ bản 69: máy bận thì màn Đội chưa xếp xong lúc đo.
- Xem lại bằng mắt ở 440x796 và 1366x760: Sảnh, chọn map, Hành trình, Nhân vật, Đội. Huy hiệu Điểm danh, chọn map và thanh dưới còn nguyên.
- Thêm một chỗ: trên khung máy tính, chữ "Động phủ" và "Hành trình" ở thanh dưới dính nhau, đã cho cỡ chữ theo bề ngang khung.

## Tranh truyện, bản 73
Lắp thêm 10 tấm: `403d` (bản vẽ lại, hai người đã đứng riêng) `504d 508c 508d 601c 601d 602c 603c 603d 606c`. Năm tấm `501c 501d 502c 503c 504c` đã vào cùng bản 72 khi chưa soi, nay soi lại thì tốt.
- **`606d` chưa lắp, nhờ vẽ lại:** trong tranh có hai Hàn Lập áo xanh đứng hai bên, chỉ cần một.

## Điểm danh mở lại được, bản 73
Người chơi hỏi: đóng bảng điểm danh rồi mở lại ở đâu. Trước đây không có chỗ nào.
- Hành trình có thêm huy hiệu **Điểm danh** trên cùng: chưa nhận thì sáng và ghi "Nhận quà", nhận rồi ghi "Ngày n/7" và vẫn mở xem được. Chấm ở mục Hành trình cũng tính nó.
- Sảnh: hôm nay chưa nhận thì dòng gợi ý dưới nút Xuất trận là "Điểm danh nhận quà", chạm là mở; nhận xong tự mất.
- Người mới chưa xong trận nào thì chưa hiện, như luật cũ.
- Đã thử 440x796, 390x844, 375x664, cấp 3 và 20: đóng, mở lại từ cả hai chỗ, nhận, xem lại; các huy hiệu không chạm nhau, không chạm thanh dưới.

## Mục 25: người chơi bảo bỏ, 01/01/2027. Thay bằng: nhận gì vào túi luôn (bản 72)
Không lưu trận dở, không hỏi "đánh tiếp". Đừng làm lại và đừng nhắc lại.

**Cách mới.** Trong trận, cứ hai giây ghi bản lưu một lần; trang bị ẩn hoặc đóng thì ghi ngay. Bản ghi gồm mọi thứ đã nhận và cả rương còn nằm trên đất, như khi bấm rút lui. Quay lại đánh tiếp thì lần ghi sau đè lên, không nhận trùng. Trấn Yêu Tháp và chế độ thử cũng vậy. Trang chết đột ngột mà không báo gì thì mất nhiều nhất hai giây cuối.

**Đã thử trên laptop**
- 15 trận giả lập cùng hạt giống (có túi đầy, có tháp, có giới hạn ngày): cất dần và cất một lần cho ra cùng linh thạch, linh thảo, tu vi, đồ, số lượt, bảng cuối trận.
- Trang thật: mở rương ở đợt 1 rồi bỏ trang không báo; đóng khi còn hai rương trên đất; ẩn ba lần rồi đánh tới hết. Đồ đủ, không trùng.
- Một lần ghi: giữa 0,1 mili giây, lâu nhất 0,7.
- Chưa thử trên iPhone thật.

**Bên web thử giúp:** nhặt đồ ở đợt 1 rồi vuốt tắt hẳn ứng dụng, mở lại xem túi; chuyển qua ứng dụng khác rồi quay lại đánh tiếp, đếm đồ.

## Tranh truyện, bản 72
- Lắp thêm 23 tấm, đã soi hết: `202c 202d 204d 205c 205d 206c 206d 207c 207d 301c 301d 302c 302d 305c 309c 309d 401c 401d 402c 402d 403c 408c 408d`.
- **`403d` hỏng, chưa lắp, nhờ vẽ lại:** Nam Cung Uyển và vị trưởng lão Mộ Lan dính thành một người, mặt già tóc bạc mặc áo của nàng. Cần hai người đứng riêng.

## Mục 30 phần A và mục 29, bản 71
**30A, điều khiển bị trễ: đạt.** Đo bằng `do-tay.js` trên máy này (Chrome, giữa 5 lần, chạy hai lượt): bắt đầu đi 33 đến 34 ms (trước 50), đủ tốc độ 50 (trước 150), bắt đầu quay đầu 50 đến 51 (trước 117), quay đầu đủ tốc độ 66 đến 67 (trước 216), thả tay trôi 2,3 đến 2,4 điểm (trước 2,8). Chưa đo trên iPhone thật.
- `va-muc-30.py` trên Windows ghi lại file bằng kiểu xuống dòng khác, mình đã trả về như cũ. Script sau nên mở file với `newline=''`.

**29, số hồi ở Cốt truyện: xong.** Ghi thứ tự 1, 2, 3... trong từng vùng, cho cả hai nhân vật. Khóa đợt và bản lưu giữ nguyên.

**30B (đưa sương và hạt nhiễu ra lớp riêng): chưa làm.**

## Mục 23 và 24, bản 70
**23, tải sẵn phần trận: đạt.** Đo trên máy chủ cục bộ không nén, bộ nhớ đệm trống:
- Người mới, tới lúc bấm được: 5,68 MB xuống 2,04 MB (cần dưới 4). Ảnh dùng chung (đồ, linh thú, đồng hành) tải sau đó, trong lúc người chơi đang chọn.
- Đứng ở Sảnh 15 giây rồi vào trận ở vùng đánh lần trước: còn tải thêm 0,15 MB, trước là 9,21 MB (cần dưới 1,5). Mạng thật chậm thì 15 giây có thể chưa tải xong; bên web nên đo với mạng 4G giả.

**24, hết khựng: bớt nhiều, CHƯA đạt trọn mức "không khung nào quá 35 mili giây".** Đo 36 giây trận ở cấp 28, Chrome vẽ bằng phần mềm (máy này không có card đồ họa trong lúc thử):
- Kiếm, trước: 8 khung quá 35, dài nhất 238. Sau: 3 khung, dài nhất 101. Lần chạy khác lúc máy bận: 14 khung, dài nhất 163.
- Cung 6 khung, dài nhất 77; thương 7, dài nhất 107; quạt 6, dài nhất 118.
- Ghi mẫu CPU ở thương: phần lớn giờ trong các khung dài là trình duyệt tự vẽ hoặc chờ, mã game chiếm ít. Chưa biết trên iPhone thật còn lại bao nhiêu.

**Đã đổi:** tô màu hiệu ứng bằng card đồ họa (so từng điểm ảnh: lệch trung bình dưới 0,13 trên 255); hạ nét giữa trận không dựng lại hình nào nữa; trùm của vùng dựng sẵn lúc vào trận; ảnh về muộn thì dựng dần. Không bớt hiệu ứng nào.

**Bên web thử giúp:** số khung trên 35 mili giây của mã game trong 3 phút ở mỗi hệ; vào trận ngay khi mạng chậm.

## Mục 28, màn hình giật trên iPhone: bản 69 (bên web sửa)
- Chỉ sửa `game/san.js`. Chưa thử trên iPhone thật.

## Bản 68
- **Bày trận:** câu lúc bày trận đổi thành "Di chuyển trong vòng trận, đòn mạnh dần".
- **Tranh truyện:** lắp thêm 7 tấm `101c 101d 104d 107c 107d 108c 108d`, tất cả đã soi. Dải tối sau chữ nay gắn vào khối chữ, chữ dài thì dải cao, không đặt số pixel theo máy. Tranh cũ vẽ lại giữ nguyên tên thì lần lắp sau tự lấy bản mới hơn. Ba tấm 101c, 101d, 104d nửa dưới vẫn đen kín từ trong tranh.
- **Áo thường của cả hai người** chạy bốn khung vẽ thật, vậy là đủ 18 bộ.
- **Mục 14, số đo máu mất mỗi cú trúng mối nguy** (phần trăm máu tối đa, từ Huyết Sắc tới Tiểu Cực Cung): 2,9 / 10,2 / 5,5 / 3,9 / 2,5 / 10,7 / 11,1. Đo bằng người giả lập đứng yên, chưa đo với người thật.
- Chưa thử trên iPhone thật.

## Mục 27: xong, bản 67
- Đã chạy `va-san.py`, `lap.py`. `soat.js`: 34 màn ở mười cỡ máy, in "Sạch hết".
- Lưu ý cho bên web: khi máy chạy nặng, `soat.js` chờ 260 mili giây là hơi ngắn, màn Đội báo chồng nhầm vài chỗ (đo lúc chưa vẽ lại theo số mới). Chạy với `--anh` thì nó chờ 900 mili giây và sạch.
- Mở lại xem bằng mắt: Động phủ ở 375x553 và ở 440x894 mở từ màn hình chính, Trận kỳ, Nhân vật, Đội, Linh thú, Hành trình, Chọn map, Sảnh. Chưa thử trên iPhone thật.
- Người chơi thử: mở từ biểu tượng ngoài màn hình chính, vào Động phủ xem chữ "Vẽ phù", "Dược viên" có còn chui dưới thanh không.

## Đồ mặc chạy bốn khung vẽ thật, nền Động phủ mới: bản 66
- Tám bộ theo vùng (Thiên Nam tới Tiểu Cực Cung) của cả hai người nay chạy bằng bốn khung vẽ thật như trang phục. Giày từng khung đã nhuộm đúng màu giày của bộ.
- Áo thường chưa lắp: Hàn Lập mới có hai khung thật, Nam Cung Uyển chưa có khung nào. Tạm thời vẫn dùng bước chân tự tính.
- Động phủ: nền đá kéo dài xuống tận dưới, hết khoảng đen quanh dược viên, bàn phù và trận kỳ. Vị trí đồ vật, lửa, khói không đổi.
- Bên web nên thử: mặc đủ áo từng vùng rồi chạy qua lại, chân đổi bước thật, thân và vũ khí không nhảy; giày không còn trắng.
- Đo mục 18 bản 24 bậc ở laptop, 58 giờ, hệ thương: Nguyên Anh 23 lượt trống trên 90, Hóa Thần 102 trên 221 (trước 118 trên 209), đỉnh ở giờ 49,8. **Chưa đạt** theo máy đo của laptop, khác số của bên web (0 trên 112 và 29 trên 194). Máy laptop mỗi lượt chỉ đủ linh thạch cho khoảng nửa bậc trận kỳ, cuối đường mới tới bậc 15, còn dư 48 nghìn Huyền Thiết và 1.600 Canh Tinh. Nếu muốn hai máy cùng đạt thì hạ phần linh thạch trong `kyGia`. Laptop chưa tự sửa số.

## Mục 17 và 18: đứng lâu bị phạt, năm lá trận kỳ: bản 65
Luật lắp bằng lệnh `va-muc-17-18.py`, bản 24 bậc của bên web, không sửa số nào. Phần hình và chữ:
- **Đứng lâu:** thanh máu ngả xám khi khí huyết ngưng trệ, hiện câu "Đứng lâu, khí huyết ngưng trệ" nhiều nhất hai lần mỗi lượt, vòng đỏ giáng dưới chân như mọi đòn báo trước. Bước ra thì thanh máu xanh lại.
- **Trận kỳ:** chỗ mới trong Động phủ, góc dưới bên phải, hiện từ Nguyên Anh. Một màn, không cuộn: năm lá cờ cắm quanh vòng trận, dưới mỗi lá là bậc, chỉ số và giá; thiếu món nào thì số đó đỏ. Chạm lá nào nâng lá đó. Nâng được thì lá sáng viền, tên ở Động phủ có chấm. Nút "Nâng nhanh hết" nâng luôn trận kỳ, lá thấp trước.
- **Vòng trận trong trận:** cả năm lá cùng bậc 6, 12, 18, 24 thì thêm một vành sáng và dày hơn.
- Đo ở laptop, sức lúc vừa mở vùng, mỗi bên sáu lượt, đứng yên so với né: Huyết Sắc 1,3 so với 9,3; Loạn Tinh Hải 1 so với 13; Mộ Lan 3 so với 15; Truy Ma 1 so với 15. Cần nhiều nhất một nửa: đạt ở bốn vùng này. Đại Tấn, Côn Ngô, Tiểu Cực Cung laptop chưa đo.
- Mục 18: laptop chưa đo bản 24 bậc này, đang chạy, số sẽ ghi ở bản sau.
- Bên web nên thử: bản lưu Nguyên Anh có đủ nguyên liệu, nâng từng lá rồi "Nâng nhanh hết"; vào trận bày trận ở bậc 0, 6 và 24; đứng yên 4 giây xem thanh máu. Laptop chưa thử trên iPhone thật.

## Chọn map: lướt qua ảnh mà chữ chưa đổi: bản 63
Trước đây chữ đợi cuộn dừng hẳn rồi thêm 90 mili giây mới đổi. Nay ảnh qua nửa màn là tên, lời và đồ rớt đổi ngay trong khung hình đó. Bảng của các map được dựng sẵn lúc tay không vuốt. Khung giữ chiều cao, tên và nút đứng yên khi đổi map, kể cả map khóa. Chạm để nhảy xa thì chữ không nháy qua các map giữa đường.
- Đo bằng vuốt cảm ứng thật trong Chrome: từ lúc ảnh qua nửa màn tới lúc chữ đổi 0 tới 1 khung hình (cần dưới 50 mili giây), vuốt nhanh năm map liền cũng vậy, không khung nào quá 17 mili giây.
- Thử trên iPhone thật: vuốt chậm, vuốt nhanh liền mấy map, vuốt tới map khóa rồi vuốt lại. Laptop chưa thử được trên iPhone.

## Khung chạy vẽ lại lúc 11:36: bản 63
Đã lấy lại trọn bộ dáng đứng, bốn khung chạy và `.json` của bốn hệ và tám trang phục, cho cả hai nhân vật. Hết mép vuông cạnh tay trái và áo choàng bị cắt (Tử Điện, Thanh Loan, Trúc). Đồ mặc theo vùng sẽ lắp khung chạy khi Drive đủ cả 18 bộ.
- Thử: ở Luyện Khí, chạy qua lại với Tử Điện và Thanh Loan, nhìn cạnh tay trái. Đạt khi không còn ô vuông tối.

## Trang phục chạy bằng khung vẽ thật: bản 62
Cả tám trang phục của hai nhân vật nay có bốn khung chạy vẽ riêng (khung 2 và 4 trên Drive đã hết là ảnh tạm, đã so từng điểm ảnh và soi mắt). Mỗi bộ một tấm riêng, chỉ tải bộ đang mặc nên vào trận không lâu hơn.
- Thử: Chế độ thử, cảnh giới Luyện Khí (từ Kết Đan là bay, không thấy chân), mặc từng trang phục, kéo cho chạy qua trái rồi phải. Đạt khi chân đổi bước, thân và tay không nhảy chỗ, dừng thì về dáng đứng.
- Tranh truyện trên Drive: 24 tấm, đã lắp hết từ trước, không có tấm mới.

## 3. Mặc đồ nào hiện đồ đó: bản 61
18 bộ (tám vùng và áo thường, hai nhân vật) đã lắp, ở Sảnh, mọi màn có hình nhân vật và trong trận. Vũ khí cũng là đúng món đang cầm: 48 kiểu (bốn hệ, mỗi hệ bốn phẩm và tám bộ). Có trang phục thì áo là trang phục, vũ khí vẫn là món đang cầm.
Ô áo trống: giữ nguyên hình của hệ, kể cả vũ khí vẽ liền trong hình đó, ở cả sảnh lẫn trận. Áo thường bốn phẩm dùng chung một hình. Ảnh về chân còn mang tất trắng, đã nhuộm thành giày vải theo màu từng bộ; giày và mũ đang mặc chưa hiện riêng vì chưa có ảnh.
- Thử: Chế độ thử, mặc lần lượt áo Mặc Giao, Băng Phách, áo thường, đổi bốn hệ vũ khí; vào trận xem cùng áo, cùng vũ khí; cởi áo; mặc rồi ẩn trang phục. Đạt khi sảnh và trận luôn giống nhau.
- Laptop đã chụp 18 bộ ở sảnh, và trận cho cả hai người với đủ bốn hệ. Chưa thử trên iPhone thật.

## 1. Nút gây mất đồ trông như nút quay lại: xong, bản 47
Dung luyện có hình lò nuốt đồ, Thả đi có hình xích đứt, cả hai viền đỏ (`vongN` thêm tham số `nguy`). Viền đỏ cho cả xác nhận Thả đi, Xóa, Chơi lại từ đầu, Đổi món, Bán, Bán món thường. Reset chỉ số đổi sang hình cái cân, không viền đỏ. Mũi tên `lui` chỉ còn để quay lại và lật trang.

## 2. Màn Thành tựu khó hiểu: xong, bản 47
Tám hàng vừa một màn: hình, việc cần làm, thanh tiến độ, bậc, phần thưởng. Nhận được thì lên đầu kèm nút Nhận, xong năm bậc thì mờ và xuống cuối.

## 21. Chiêu mộ đổi linh thạch ra tu vi: đã bịt, bản 55
Gặp lại người đã đủ sao thì nhận Huyền Thiết hoặc Canh Tinh và một phần linh thạch, không còn linh thảo, đan hay trứng. Số đan mỗi cảnh giới chỉnh lại để mỗi cảnh giới lâu gấp đôi cảnh giới trước. Cấp chiến đấu từ 130 lên chậm hơn, không kịch trần trước đỉnh. Đồng hành lên được tới cấp 30, mười cấp sau tăng một nửa.
Máy tự chơi của laptop, kiếm và thương, tính cả nghỉ 45 giây mỗi lượt: vào Trúc Cơ 1,6 giờ, xong Trúc Cơ khoảng 5, xong Kết Đan khoảng 11,5, xong Nguyên Anh khoảng 24, hết Hóa Thần đại viên mãn khoảng 49.
Còn lại: khoảng ba phần mười số trận ở giai đoạn cuối, ba trận liền gần như không mạnh thêm; cuối đường còn dư linh thạch, Huyền Thiết, Canh Tinh. Trận pháp sẽ dùng bớt phần dư này.

## Giao diện thoáng hơn: bản 60
Người chơi thấy màn đầy, ngộp. Đã thu nhỏ nút và huy hiệu, dịu màu nút và hào quang ở sảnh, nhân vật ở Sảnh và Tu luyện nhỏ lại, chừa khoảng trống trên huy hiệu Sảnh. Lớp giao diện sau xin giữ cỡ này: nút cao khoảng 44, huy hiệu dưới 38, Sảnh 54; đừng làm to và đậm trở lại.

## Câu nói còn treo khi đổi màn, khung chạy thật: bản 59
Đổi mục ở thanh dưới hoặc mở Cài đặt thì câu đang nói tắt ngay. Cả hai nhân vật với cả bốn hệ vũ khí nay chạy bằng bốn khung vẽ thật; riêng trang phục còn chờ khung 2 và 4.

## 15. Trận pháp: bản 58
Từ Trúc Cơ, trong trận có nút Ngũ Hành Trận phía trên hàng phù. Bấm là bày ngay dưới chân, giữ 12 giây, 18 giây bày lại được, tốn nửa giá một lượt chiêu mộ. Đứng trong trận đòn mạnh thêm 15%, lên dần tới 45% sau 6 giây; rời trận thì nguội dần. Trúng đòn nặng khi đang trong trận thì trận vỡ.
Đo bằng máy, mỗi map bốn lượt: đứng yên so với né trung bình 0,42 khi có trận, 0,45 khi không; nhịp lên cảnh giới 20 giờ đầu không đổi. Chưa dùng Canh Tinh, vì Canh Tinh ít lúc mới vào Trúc Cơ.

## Thanh dưới, lần hai: bản 58
Người chơi yêu cầu: không khung, không vạch ngang, các mục nổi thẳng trên cảnh, Sảnh to nhất, mục đang mở phóng to và sáng lên, lời nói không che Sảnh. Kiểu này nằm ở cuối `game/giao-dien.css`, đè lên phần `#nav` của `tu-tien.css`; lần cập nhật lớp sau xin đừng thêm lại nền và vạch.

## 22. Lớp giao diện cập nhật: bản 57
Đã lắp bằng `lap.py`. Cùng bản: Hàn Lập cầm kiếm có bốn khung chạy vẽ thật; 16 bộ trang phục dùng dáng trận tay trống vẽ riêng. Khung chạy 2 và 4 của mọi trang phục, của Nam Cung Uyển cầm kiếm vẫn trùng ảnh đứng nên chưa lắp.

## 21, phần A, B, C của bên web: bản 56
A. Số liệu lắp đúng bảng của bên web. Máy tự chơi của laptop (thương, tính cả nghỉ): xong Luyện Khí 1,5 giờ, xong Trúc Cơ 4,3, xong Kết Đan 10,2, xong Nguyên Anh 21,7, tới Hóa Thần hậu kỳ 42; lần đo dừng ở 48 giờ nên chưa thấy đại viên mãn.
Cấp chiến đấu: `cNeed` dốc hơn từ cấp 130, lúc dừng ở 48 giờ mới cấp 271, không còn chạm trần khi vào Hóa Thần. Khoảng ba phần mười số trận vẫn gần như không mạnh thêm.
B. Giới hạn mỗi ngày đúng bảng, tính từ Trúc Cơ. Vạch "Cơ duyên hôm nay" ở Hành trình, chạm thấy ba con số; đầy thì cuối lượt có một dòng. Lượt đánh qua nửa đêm vẫn tính vào ngày lúc vào trận. Số tiền ghi trên nút bán gộp cũng theo phần còn lại.
C. `st.gio` không lùi, giờ mạng lấy từ `Date` của `ban.js` lúc mở game và lúc quay lại. Đã thử máy lệch tới và lui ba ngày: đều theo giờ mạng. Không có mạng thì chỉnh giờ tới vẫn ăn được một lần, không lặp lại bằng cách lui giờ.

## Thanh dưới: bản 55
Người chơi yêu cầu: sảnh to ở giữa, mỗi bên ba mục, cài đặt xuống ngoài cùng bên phải. Chữ "Chế độ thử" dời vào dưới số lực chiến, hết đè thẻ.

## 18. Mạnh lên đều từ Nguyên Anh: xong, bản 54
Tầng Luyện thể, Thần thức và trần cường hóa mở dần theo từng tiểu cảnh giới, ba cấp cường hóa cuối tốn nhiều Huyền Thiết hơn. Phần sức nhảy khi đột phá chia đều cho các tiểu cảnh giới. Cấp chiến đấu ở đỉnh Hóa Thần khoảng 200 trên 300 nên giữ nguyên. Bản lưu cũ giữ nguyên tầng và sức.
Máy tự chơi: thời gian lên đỉnh vẫn 8,6 giờ; cả 91 trận có 6 lần ba trận liền gần như không mạnh thêm, đều sau khi vào Hóa Thần.

## 19. Hiểm địa, Tuyệt địa: bản 54, đạt một phần
Linh thảo và số đan nhân theo độ khó, thưởng chung 1,6 và 2,4 lần (trước 1,35 và 1,8), trùm Tuyệt địa chắc chắn rơi đồ bộ. Máy luôn chọn độ khó cao nhất lên đỉnh sau 7,2 giờ, nhanh hơn 16% (mong muốn khoảng 25%).

## Người chơi báo sáng 01/01: xong, bản 52, 53
- Màn chọn nam nữ: hai người thu nhỏ, trọn cả kiếm, không chồng nhau.
- Lực chiến hiện đủ từng chữ số (1.679.099) ở góc trên, bảng mạnh lên, bảng món đồ.
- Bốc bảo: nền bàn thờ, đĩa bát quái xoay, sáu món có thể trúng bay quanh. Thêm tranh truyện 204c, 304d.
- Khung chạy kiếm, cung, quạt và hai trang phục mới trên Drive: khung 2 và 4 vẫn trùng ảnh đứng, chưa lắp được, cần vẽ thật hai khung đó.

## 17. Đứng yên vẫn thắng: đã sửa, bản 51, đạt một phần
Từ Trúc Cơ, đòn có báo trước trừ theo phần trăm máu tối đa (quái thường 9%, tinh anh 15%, mối nguy 13%, trùm 24%, nhân thêm theo cảnh giới, thủ giảm nhiều nhất một nửa). Trúng liên tiếp thì mỗi lần đau thêm, né sạch 6 giây thì hết. Hút máu có trần 3% máu mỗi giây, trước đây có lúc hồi 10% mỗi giây. Thời gian báo trước giữ nguyên.
Đo bằng máy tự chơi, số đợt đứng yên so với né: Huyết Sắc 0,33; Loạn Tinh Hải 0,33; Trụy Ma Cốc 0,33; Mộ Lan 0,79; Đại Tấn 0,77; Côn Ngô 0,75; Tiểu Cực Cung 0,67. Bốn map cuối chưa xuống được một nửa; tăng nữa thì người né cũng thua sớm. Thời gian lên đỉnh còn khoảng 8,7 giờ (trước 9,5).

## 8. Câu nói sau khi chọn vũ khí: xong, bản 51
Về sảnh là câu nói nằm dưới nút như mọi câu khác.

## 20. Giao diện tu tiên: xong, bản 51
Đã lắp bộ của bên web bằng `lap.py`, soi lại các màn chính và màn vẽ phù.

## 15. Phù lục: xong phần đầu, bản 50 (trận pháp làm sau)
Động phủ có bàn vẽ phù (mở cùng lúc với dược viên). Chọn một trong bốn lá, tô theo nét mờ trên giấy vàng bằng một ngón tay; lệch hay nhấc tay chỉ tô lại nét đó, xong mới trừ linh thảo và linh thạch, đều tay được hai tấm. Trong trận phù nằm mép trái, chạm là dùng, mỗi loại hai tấm một trận: Hỏa Long (lửa quanh người), Kim Cang (khiên), Định Thân (quái đứng yên 3 giây), Tụ Linh (hút linh khí, hồi máu). Thủ lĩnh và trùm đôi khi rơi phù. Save cũ được tặng mỗi loại hai tấm.

## 16. Nút Nhận xấu: xong, bản 50
Bỏ nút bầu dục, chính phần thưởng là chỗ bấm: linh thạch to, quầng vàng dịu, chữ "Nhận" nhỏ. Chạm thì món bay lên. Nhiệm vụ ngày và Điểm danh dùng cùng kiểu. Chữ "Vượt tổng 5 đợt ở các map" đã đổi.

## 4. Truyện thiếu tranh: xong phần nền, bản 48
Cảnh chưa có tranh riêng thì nền là tranh vùng đất của cảnh đó. Ba tranh của Nam Cung Uyển đã lắp (102d, 105d, 110d). Còn 64 cảnh dùng tranh vùng đất.

## 5. Chỉ cách chạy: xong, bản 48
Trận đầu có bàn tay kéo mẫu và chữ "Kéo để chạy", mất hẳn khi kéo lần đầu (`ui.keo`).

## 7. Nhân vật chính bị chìm: xong, bản 48
Vòng lửa thấp và mờ hơn, liền vòng. Đồng hành đứng cách nhau gần gấp đôi, rảnh thì vây quanh nhân vật.

## 8. Lời thoại đè lên nhân vật ở sảnh: xong, bản 48
Trên nút Xuất trận không đủ chỗ trống, nên lời nằm ngay dưới nút, thay dòng gợi ý trong lúc nói.

## 9. Chí bảo chật: xong, bản 48
Mỗi món một dòng công dụng, đỉnh nhỏ lại, lửa không che giá nữa.

## 10. Bìa công pháp: xong, bản 48
Mười bìa vẽ riêng (`img/sach.webp`).

## 11. Bốc bảo: xong, bản 48
Linh thạch ba phẩm là ảnh thật (`img/lth.webp`), dưới nút có sáu món mẫu đúng các phẩm có tỉ lệ. Tỉ lệ giữ nguyên.

## 12. Túi đồ: xong, bản 48
Còn một hàng nút, bộ lọc nằm sau nút Lọc, Bộ và Lưu phái cũng ở đó. Màn cao hiện 18 món thay vì 12.

## 13. Màn thua: xong, bản 48
Hiện con đã hạ mình và một nút nâng việc lợi nhất.

## 6. Loạn Tinh Hải: xong, bản 49
Nền mới là bãi cát ướt với lạch nước nông có viền bọt.

## 14. Mối nguy từng vùng: xong, bản 49
Từ đợt hai, khoảng hai mươi giây một lần, luôn báo trước, không ra lúc đánh trùm, không có trong tháp (`tai` trong logic.js). Huyết Sắc: huyết vụ độc. Loạn Tinh Hải: sóng quét, cuốn cả quái. Mộ Lan: lốc đuổi, hút quái. Trụy Ma Cốc: dung nham. Đại Tấn: oan hồn đuổi theo. Côn Ngô Sơn: đá rơi, trúng cả quái. Tiểu Cực Cung: bão tuyết làm chậm. Thiên Nam để yên cho người mới.
Xem nhanh: trong console `__game.B.enter(2); __game.B.troT = 0`.

## 31. Trả cảnh giới về như cũ: xong, bản 74 (bên web sửa)
Người chơi dặn 13:50: "giao diện của cảnh giới oke mà, k cần thay đổi đâu". Bản 73 lỡ lắp script mục 31 đời đầu. Đã trả hào quang trong `aura.js` và màn Cảnh giới (`tu-tien.css`, một nút trong `main.js`) về y như bản 72, phần còn lại của mục 31 giữ nguyên. Laptop `git pull` trước khi làm tiếp, đừng chép đè bằng bản cũ trên máy. `va-muc-31.py` và `lap.py` mới trong `tu-web/` đã đúng.

## 34, 35. Đồng hành: màn Đội, bảng chọn người, và trong trận: xong, bản 75 (bên web sửa)
Người chơi duyệt ("hợp lý apply đi"). Chạy va-san, va-muc-31, va-muc-34, va-muc-35, lap. File mới `game/doi-hinh.js`. soat.js sạch ở mười hai cỡ. Trả mã lại cho laptop, `git pull` trước khi sửa tiếp.
