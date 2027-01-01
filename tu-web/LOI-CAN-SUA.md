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
