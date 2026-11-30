# Montage.
A team with aesthetic mindset — film, packaging & AI imagery from Saigon.

Single-page portfolio site, served with GitHub Pages.

## Cập nhật dự án (quả cầu Universe + Selected Work)

Toàn bộ dự án nằm trong **một file duy nhất: `projects.js`**. Không cần sửa `index.html`.

### Cách 1: dùng trình chỉnh sửa (dễ nhất)
1. Mở `https://<trang-của-bạn>/editor.html`.
2. Sửa tên, mô tả, vai trò; kéo thả ảnh vào ô xanh của từng dự án. Bấm **Xem thử trên trang** để xem quả cầu với ảnh mới.
3. Bấm **Tải ảnh đã đổi tên** → up các ảnh đó vào thư mục `work/` trên GitHub (Add file → Upload files).
4. Bấm **Tải projects.js** → up đè file `projects.js` ở thư mục gốc trên GitHub.
5. Commit. Trang tự cập nhật sau khoảng 1 phút.

### Cách 2: sửa tay
1. Up ảnh vào `work/` (ảnh ngang, JPG 16:9 ~1600×900, dưới 300KB).
2. Mở `projects.js`, sửa/ thêm các khối `{ title, meta, roles, images }`.
   Ảnh đầu tiên trong `images` là ảnh bìa. Để `images: []` sẽ dùng hình minh hoạ tạm.
3. `tintBlue: true` phủ ảnh theo tông xanh Montage; `false` giữ màu gốc.
