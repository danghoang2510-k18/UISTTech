# Website STTech

Website giới thiệu STTech, viết bằng HTML, CSS và JavaScript thuần.

## Chạy demo

Cần cài Node.js 22.12 trở lên.

```bash
npm install
npm run dev
```

Trang tự mở tại http://localhost:3000. Nhấn `Ctrl + C` để dừng.

## Đóng gói để đưa lên hosting

```bash
npm run build
```

Kết quả nằm trong thư mục `dist/`.

## Cấu trúc

- `*.html`: các trang của website
- `css/`: `variables.css` (màu, cỡ chữ), `base.css`, `layout.css`, `pages.css`
- `js/`: `data.js` (nội dung bài viết, câu trả lời chat), `common.js` (dùng chung), còn lại theo từng trang
- `assets/`: ảnh và logo
- `design/`: bản thiết kế gốc để đối chiếu, website không dùng tới
