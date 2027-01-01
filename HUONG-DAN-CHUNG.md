# Hướng dẫn làm chung

- Laptop sửa toàn bộ code.
- Bên web chỉ thêm file vào `tu-web/`, không sửa code hay file nào khác. Laptop lấy về rồi lắp vào `game/`.
- Ngoại lệ: laptop im 60 phút mà `tu-web/LOI-CAN-SUA.md` còn việc thì bên web được sửa `game/`, sau khi ghi tên mục đang sửa vào đầu file đó và đẩy lên. Laptop đẩy lại thì bên web trả mã.
- Luôn `git pull` trước khi làm.
- Chạy thử rồi mới commit và push.
- Không force push. Push bị từ chối thì `git pull` rồi push lại.
- Không đẩy: ghi chú, `CLAUDE.md`, thư mục ghi nhớ, file zip, ảnh gốc, email, tên máy, đường dẫn trên máy, mật khẩu, token.
- Game mới nạp thêm file nào thì mở file đó trong `.gitignore`, vì mặc định mọi thứ bị chặn.

Chạy thử: trong `game/` gõ `python -m http.server 8123`, mở `http://localhost:8123/`.
Push lên `main` thì trang chơi tự cập nhật sau khoảng 1 đến 2 phút.
