# Phàm Nhân Nhặt Đồ

Game tu tiên chạy trong trình duyệt, JavaScript thuần, không có bước đóng gói. Trang chơi: https://doson280897.github.io/pham-nhan-nhat-do/ (đẩy lên `main` là lên trang).

## Thư mục

- `game/`: toàn bộ game. `logic.js` luật chơi, `main.js` màn hình và trận đánh, `sw.js` cất ảnh và chơi khi mất mạng, `ten.js` nối tên ảnh trong mã với file trong `images/`, `khuon.json` cỡ và chỗ đặt của từng ảnh.
- `game/images/`: ảnh theo nhóm, mỗi thư mục có mục lục. `generated/` là tấm máy ghép. `game/audio/`: nhạc và giọng nói.
- `tools/`: kiểm thử và đóng gói. `.claude/`: agents và skills. `docs/engine-reference/web/`: tài liệu đi kèm skills.

## Làm việc

- Trả lời chủ game bằng tiếng Việt, câu ngắn. Sửa lỗi thì làm luôn, không hỏi trước từng file. Tính năng mới hoặc đổi cân bằng thì hỏi trước.
- Bản lưu cũ trong máy người chơi phải còn chơi được (`Luat.clean`).
- Không cắt hiệu ứng để cho mượt. Không đưa ghi chú, ảnh nháp, khóa hay mật khẩu lên kho, kho này công khai.
- Ảnh chủ game tự đổi trên GitHub thì giữ nguyên, đừng ghi đè. Thấy `release.py` báo "người chơi đã đổi" là đúng.

## Lên bản

1. `node tools/soat.js`: dò chữ và nút đè nhau ở mọi màn.
2. `python3 tools/release.py`: tăng số bản, ghi lại các sổ. Thay ảnh bằng tay thì thêm `--nhan <đường dẫn ảnh>`.
3. Commit, đẩy lên `main`, không force.
4. `node tools/kiem-mang.js`: đợi trang thật lên đúng bản và mở thử.

## Agents và skills

Lấy từ [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) (MIT, xem `.claude/LICENSE-claude-code-game-studios.txt`). Đã bỏ agents của Godot, Unity, Unreal, bỏ các script tự chạy và bảng quyền riêng của họ. Chỗ nào trong đó trái với file này thì theo file này.
