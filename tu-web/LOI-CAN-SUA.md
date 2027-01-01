# Lỗi cần sửa

Lỗi người chơi báo, bên web ghi lại cho laptop sửa. Giờ Việt Nam. Làm theo thứ tự trong file từ trên xuống; số mục chỉ để gọi tên, không phải thứ tự.

- Laptop sửa xong thì ghi vào `game/DA-SUA.md`: số mục, đã sửa gì, ở bản nào (số trong `game/ban.js`). Không cần sửa file này.
- Bên web khoảng mỗi tiếng xem có bản mới không, có thì chơi thử rồi ghi "Bên web kiểm" ngay dưới mục: đạt, hoặc chưa đạt vì sao. Mục ghi chưa đạt thì làm lại trước khi sang mục mới.
- `.gitignore` đang chặn `game/DA-SUA.md`. Thêm dòng `!/game/DA-SUA.md` để file này lên được GitHub.
- Số dòng dưới đây tính theo bản 46, có thể lệch khi code đổi. Tìm theo tên trong dấu `` ` `` thì chắc hơn.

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

## 17. Đứng yên vẫn thắng gần bằng người né giỏi

**Bên web kiểm ở bản 51: đạt một phần.** Số đợt đứng yên so với né: Huyết Sắc 3 so với 12 (đạt); Loạn Tinh Hải 14 so với 16 (chưa đạt, bên laptop đo ra 0,33); Mộ Lan 15 so với 19 (chưa đạt, khớp số laptop). Đo bằng `tu-web/do-kho/dung-yen.js`, nhân vật vừa lên cảnh giới. Chuyện 8,7 giờ: xem mục 21.

- Đo ở map vừa mở, ba lần mỗi kiểu. Người mới ở Thiên Nam: đứng yên tới đợt 1, né đòn tới đợt 3, tốt. Trúc Cơ: 6 so với 12 ở bản 48, 9 so với 12 ở bản 49. Kết Đan: 15 so với 12 tới 18. Nguyên Anh: 15 tới 18 so với 18. Hóa Thần ở Côn Ngô Sơn: 12 so với 15. Từ Kết Đan trở đi chỉ số quyết định hết.
- Cần làm: đòn có báo trước (vòng đỏ, vệt đỏ, chiêu trùm, mối nguy của vùng) lấy theo phần trăm máu tối đa, ví dụ quái thường 8%, mối nguy 12%, trùm 20 tới 25%, thủ giảm được nhiều nhất một nửa. Đòn chạm thường giữ như cũ. Chỉ áp dụng từ Trúc Cơ, và phần báo trước không được ngắn đi, để khó mà công bằng.
- Đạt khi: từ Trúc Cơ tới Hóa Thần, đứng yên tới nhiều nhất nửa số đợt của người né đòn (`do-kho/dung-yen.js`).

## 18. Từ Nguyên Anh, đánh mãi không mạnh thêm

- Luyện thể và Thần thức đầy 30 tầng từ Trúc Cơ hậu kỳ, khoảng giờ thứ 4. Cấp chiến đấu kịch 300 khoảng giờ thứ 24. Cường hóa chạm trần ngay khi vừa lên cảnh giới. Cuối đường còn dư khoảng 34 triệu linh thạch, 36 nghìn Huyền Thiết, 250 nghìn linh nhục, 1.600 Canh Tinh.
- Vì thế sức nhảy gấp 2,5 tới 3,5 lần lúc đột phá đại cảnh giới rồi gần như đứng im nhiều giờ.
- Cần làm, chỉ chỉnh cái đang có, không thêm hệ mới:
  1. Trần Luyện thể, Thần thức theo cảnh giới (ví dụ 10, 15, 20, 25, 30), giá tăng theo cảnh giới.
  2. Cấp chiến đấu không kịch trần trước Hóa Thần đại viên mãn.
  3. Trần cường hóa mở dần theo tiểu cảnh giới, giá những cấp cuối đắt hẳn lên để hút Huyền Thiết và linh thạch.
  4. Giảm bước nhảy khi đột phá còn khoảng gấp 1,6, phần còn lại chia đều cho các tiểu cảnh giới.
- Giữ nguyên sức của bản lưu đang chơi, không ai bị yếu đi sau khi cập nhật.
- Đạt khi: không có ba trận liền nào mà không mạnh thêm, và tổng thời gian không ngắn hơn bảng trên.

## 19. Hiểm địa, Tuyệt địa chưa đáng đánh

- Cho máy luôn chọn độ khó cao nhất có thể thì tới Nguyên Anh vẫn mất gần 18 giờ, không nhanh hơn đánh Thường (khoảng 16 giờ). Linh thảo không được nhân theo độ khó (`kill`, dòng `this.herb +=`), còn đan từ thủ lĩnh chỉ tăng tỉ lệ nên dễ chạm trần.
- Cần làm: linh thảo và số đan cũng nhân theo `gain` của độ khó. Trùm Tuyệt địa chắc chắn rơi một món đồ bộ. Người đánh giỏi phải lên nhanh hơn người đánh Thường khoảng một phần tư thời gian.

# Việc cải thiện, mục 3 tới 15 (08:13, 01/01/2027)

Bên web chơi thử bản 46 trên máy giả lập cỡ iPhone rồi liệt kê. Người chơi xem danh sách và viết: "thêm vào task cho local đi". Xếp từ đáng làm nhất, làm lần lượt từ trên xuống. Cách sửa là đề nghị của bên web.

Muốn thấy lại các màn sau này: Cài đặt, bật Chế độ thử, chọn Cảnh giới.

## 3. Mặc đồ mà hình nhân vật không đổi

- Thấy gì: mặc đủ 5/5 bộ Mặc Giao (đỏ) hay Băng Phách (trắng), Hàn Lập vẫn áo xanh, kiếm ngọc ở sảnh, túi đồ và trong trận.
- Cần làm: có trang phục thì hiện trang phục, không thì hiện đồ đang mặc, ô trống giữ áo của hệ. Sảnh và trận dùng cùng một hình. Ít nhất vũ khí và áo phải đúng.
- Ảnh: máy thuê đang vẽ 18 bộ theo đồ mặc, kèm hình trong trận, dự kiến khoảng 10:30 sáng 01/01 giờ Việt Nam có trong thư mục Drive `pham_nhan`. Chưa có thì làm mục khác trước.
- Chỗ chọn hình: `V.lead.now` trong `game/dan.js`.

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

## 14. Mỗi vùng một mối nguy riêng

**Bên web kiểm ở bản 49: hình đạt, sức còn quá nhẹ.** Đã gọi thử sóng, lốc, dung nham, bão tuyết, đều báo trước rõ. Nhưng ở bản lưu thử Hóa Thần, một lần trúng chỉ mất 100 tới 246 máu trên 76 tới 86 nghìn, nên không cần né. Sửa chung ở mục 17.

Ví dụ sóng ở Loạn Tinh Hải, bão tuyết ở Tiểu Cực Cung, để tám map chơi khác nhau.

## 15. Trận pháp, phù lục, khôi lỗi

**Bên web kiểm ở bản 51: phù lục đạt.** Vẽ Hỏa Long Phù bằng ngón tay được hai tấm, dùng trong trận thấy lửa và quái chết. Ba lá còn lại chưa thử trong trận. Trận pháp, khôi lỗi để sau; mục 21 làm trước.

Bên web đề nghị làm **trận pháp** trước, sau mục 17 tới 19: bày trận ở một chỗ trên map, đứng trong trận thì mạnh hơn nhưng phải bỏ chỗ khi có đòn báo trước, mỗi lượt đổi chỗ vài lần. Nó làm việc chọn chỗ đứng có ý nghĩa, hợp truyện (trận kỳ, Đại Canh Kiếm Trận) và tiêu được linh thạch, Canh Tinh đang dư. Phù lục, khôi lỗi để sau, chỉ làm khi trận pháp đã ổn, tránh quá nhiều thứ cùng lúc.

Người chơi đã cho thêm tính năng mới (08:28, 01/01/2027: "2 bên tự luân phiên nhau fix và test nhé thêm tính năng nếu có"), nên tới lượt thì làm luôn, không cần gửi kế hoạch trước. Làm từng món một, món đầu chạy ổn rồi mới sang món sau.

## 21. Chiêu mộ bằng linh thạch làm game ngắn đi nhiều lần (làm trước 18 và 19)

**Vì sao hai bên đo lệch.** Bên laptop ra 8,7 giờ, bên web ra hơn 50 giờ. Không phải do thời gian nghỉ (bên web cộng 45 giây giữa hai lượt, chỉ khoảng một phần mười), cũng không phải do dược viên hay cách đánh. Đổi chéo từng phần của `sim4.js` bản cũ và `choi.js` thì chỉ một chỗ gây lệch: máy của laptop dùng linh thạch thừa để chiêu mộ liên tục, máy của bên web chỉ dùng Chiêu Hiền Lệnh. (Bên web không có `sim4.js` mới nhất của laptop; bản cũ chạy trên luật bản 51 ra Hóa Thần trung kỳ ở 8,6 giờ, cùng cỡ với 8,7.)

**Lỗ hổng.** Người đã đủ sao mà gặp lại thì `meetMan` trả linh thảo, Tụ Linh Đan và một phần linh thạch (`TANG`). Mua lượt không giới hạn nên linh thạch đổi thẳng ra tu vi: đo được hơn hai nghìn lượt chiêu mộ mỗi giờ chơi.

| Giờ tới nơi (tính cả nghỉ) | Trúc Cơ | Kết Đan | Nguyên Anh | Hóa Thần |
|---|---|---|---|---|
| Bản 51, có mua lượt (hai máy) | khoảng 0,5 | 1,4 | 2,3 và 2,6 | 4,0 và 4,4 |
| Bản 51, không mua lượt | 1,3 và 1,4 | 5,9 và 7,5 | bản 48: khoảng 16 | bản 48: khoảng 35 |
| Thử bỏ linh thảo và đan khỏi `TANG`, vẫn mua lượt | 1,4 và 1,5 | 6,9 và 8,0 | chưa đo | chưa đo |

Vậy số ngắn mới đúng với người chơi biết bấm Chiêu mộ. Người chơi muốn game khó và càng lâu càng tốt, nên cần sửa.

**Nên sửa**
1. Gặp lại người đã đủ sao thì không ra linh thảo, Tụ Linh Đan nữa. Cho thứ không đẩy tu vi, ví dụ một ít linh thạch hoặc Canh Tinh, và hoàn lại ít hơn giá lượt.
2. Sửa xong thì riêng đoạn Trúc Cơ dài hơn 5 giờ, gấp bốn đoạn trước, hơi gắt. Mốc nên nhắm, mỗi cảnh giới lâu gấp đôi cảnh giới trước: Trúc Cơ 1,5 giờ, Kết Đan 4,5, Nguyên Anh 10,5, Hóa Thần 22,5, Hóa Thần đại viên mãn khoảng 46.
3. Kéo dài bằng tu vi và độ khó, không bằng lượt trống: mỗi lượt vẫn phải mang về một thứ nhìn thấy được. Mục 18 và 19 lo phần này.

**Cách đo chung từ nay**
- Dùng `tu-web/do-kho/choi.js`, chạy `node choi.js 1 2 0.8 50 0 1` và `node choi.js 2 2 0.5 50 0 1`. Chạy lại cùng lệnh là chơi tiếp; đổi luật thì xóa `do-kho-s_*` trong thư mục tạm trước.
- Máy giờ tiêu linh thạch thừa vào chiêu mộ, như người chơi biết tính. `TUYEN=0` là người không biết mẹo. `LOGIC=<đường dẫn>` để thử một bản `logic.js` khác.
- Nó in hai số: giờ trong trận, và giờ tính cả nghỉ 45 giây mỗi lượt. Khi báo thì ghi số thứ hai, kèm tên cảnh giới. Dược viên, tháp, phường thị, độ khó cao chưa tính, nên người thật có thể nhanh hơn một chút.
- Kể từ nay "lên đỉnh" nghĩa là Hóa Thần đại viên mãn.
