# Hồ sơ Silvernia

Tuyển tập các vụ án dựa trên các vụ án trên Evidence Board của game Silver Palace.
Dự án fanmade phi thương mại thực hiện dựa trên hướng dẫn nội dung của Silver Palace.

Đọc tại: https://ho-so-silvernia.pages.dev

## Chạy

```
npm install
npm run dev      # http://localhost:5173
npm run build    # ra thư mục dist/
```

## Triển khai

Trang chạy trên Cloudflare Pages, nối với repo này: mỗi lần push lên `main`, Cloudflare tự chạy `npm run build` và đăng thư mục `dist`.

## Cấu trúc

- `src/data/cases/<mục>/<mã vụ>-<id>.js`: mỗi vụ một file (truyện, suy luận, kết, manh mối).
- `src/data/collections.js`: các mục lớn, thứ tự vụ trong từng mục, đường dẫn cũ.
- `src/data/cases.js`: gom các vụ lại và đánh số. Thêm vụ mới: tạo file, import ở đây, rồi thêm id vào `collections.js`.
- `source.md`: danh sách nguồn của từng vụ;
- `docs/devlog.md`: ghi chú biên soạn, thuật ngữ, nhật ký thay đổi.
- `src/deck.js`: carousel tem thư ở trang chủ.
- `src/main.js`: định tuyến theo hash, chuyển trang, mục lục, footer.
- `src/reader.js`, `src/style.css`: trang đọc.
- `assets-src/evidence/`: ảnh gốc từ Evidence Board (tải từ kaiden.gg).
- `scripts/prep-assets.mjs`: chép ảnh gốc vào `public/assets/` và ghi ô cắt, ảnh chờ vào `src/data/images.js` (`node scripts/prep-assets.mjs`).
- `legacy/`: bản trang một file trước đây.

Ảnh, tên nhân vật và vụ án thuộc về Elementa; dùng theo hướng dẫn nội dung fan của Silver Palace.
