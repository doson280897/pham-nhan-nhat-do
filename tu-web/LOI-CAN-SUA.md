# Lỗi cần sửa

Lỗi người chơi báo, bên web ghi lại cho laptop sửa. Giờ Việt Nam, mục mới thêm ở cuối.

- Laptop sửa xong thì ghi vào `game/DA-SUA.md`: số mục, đã sửa gì, ở bản nào (số trong `game/ban.js`). Không cần sửa file này.
- `.gitignore` đang chặn `game/DA-SUA.md`. Thêm dòng `!/game/DA-SUA.md` để file này lên được GitHub.
- Số dòng dưới đây tính theo bản 46, có thể lệch khi code đổi. Tìm theo tên trong dấu `` ` `` thì chắc hơn.

## 1. Nút gây mất đồ trông như nút quay lại (08:00, 01/01/2027)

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
