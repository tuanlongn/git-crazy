# Git Crazy Demo

## Mục đích

Dự án này được tạo ra để minh họa tác hại của việc sử dụng commit message lộn xộn và không rõ ràng trong Git.

## Vấn đề được demo

Khi xem lịch sử commit của dự án này, bạn sẽ thấy:

- Commit message không có ý nghĩa: "update", "fix", "change", "stuff", "wip", "asdf", "ok"
- Không thể hiểu được logic phát triển của dự án
- Khó khăn trong việc theo dõi các thay đổi quan trọng
- Không thể rollback hoặc cherry-pick một cách chính xác

## Cách xem lịch sử commit

```bash
# Xem lịch sử commit
git log --oneline

# Xem chi tiết từng commit
git log --stat

# Xem diff của từng commit
git show <commit-hash>
```

## Bài học

Việc viết commit message rõ ràng và có ý nghĩa là rất quan trọng vì:

1. **Dễ hiểu lịch sử phát triển**: Ai cũng có thể hiểu được dự án phát triển như thế nào
2. **Dễ debug**: Khi có lỗi, có thể nhanh chóng tìm ra commit gây ra vấn đề
3. **Dễ rollback**: Có thể quay lại phiên bản trước đó một cách chính xác
4. **Teamwork hiệu quả**: Các thành viên trong team có thể hiểu được thay đổi của nhau

## Commit message tốt nên như thế nào?

```
# Tốt
feat: add user authentication system
fix: resolve memory leak in data processor
refactor: optimize user validation logic
docs: update API documentation

# Không tốt (như trong demo này)
update
fix
change
stuff
```

## Cấu trúc dự án

- `index.js`: Server Express.js với API quản lý user
- `utils.js`: Các utility functions và DataProcessor class
- `package.json`: Cấu hình dự án Node.js

## Chạy dự án

```bash
npm install
npm start
```

Server sẽ chạy trên port 3000 với các endpoint:
- GET /users - Lấy danh sách users
- GET /users/:id - Lấy thông tin user theo ID
- POST /users - Tạo user mới
- PUT /users/:id - Cập nhật user

---

**Lưu ý**: Đây là dự án demo, không nên sử dụng trong production!