# Phàm Nhân Nhặt Đồ

Game chạy thẳng trong trình duyệt, không cần đóng gói. Chơi ở https://doson280897.github.io/pham-nhan-nhat-do/

- `game/`: toàn bộ game. `logic.js` là luật chơi, `main.js` là màn hình và trận đánh, `img/` hình, `am/` nhạc và lời nói.
- `cong-cu/`: công cụ đóng hình và kiểm thử, game không dùng tới.

Chạy thử: `python3 -m http.server 8123` ở thư mục này, mở `http://localhost:8123/game/`.

Trước khi đẩy:
1. `node cong-cu/soat.js`: dò chữ và nút đè nhau ở mọi màn, mười hai cỡ máy.
2. `python3 cong-cu/len-ban.py`: tăng số bản, ghi lại dấu hình và danh sách tải.

Khung bước đi mới: `python3 cong-cu/dong-buoc.py <thư mục ảnh>`. Đo độ khó: `node cong-cu/choi.js 7 2 0.8` cho máy tự chơi.

Mặc định git chặn mọi file. Game nạp thêm file nào thì mở file đó trong `.gitignore`.
