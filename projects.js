/* =============================================================
   ✏️  DỰ ÁN CỦA MONTAGE — CẬP NHẬT Ở ĐÂY
   -------------------------------------------------------------
   File này quyết định các hình trên QUẢ CẦU (Universe) và phần
   SELECTED WORK. Không cần đụng vào index.html.

   Cách dễ nhất: mở trang  editor.html  (trình chỉnh sửa có giao
   diện), điền thông tin, bấm "Tải projects.js" rồi thay file này.

   Hoặc sửa tay:
   1. Up ảnh vào thư mục  work/  (ảnh ngang, JPG ~1200x900, < 300KB)
   2. Mỗi dự án là một khối { ... } bên dưới:
        title  : tên dự án
        meta   : dòng mô tả ngắn (loại hình · khách hàng · năm)
        roles  : các việc Montage đã làm
        images : đường dẫn ảnh, ví dụ ["work/triton-1.jpg","work/triton-2.jpg"]
                 Ảnh đầu tiên là ảnh bìa. Để trống [] = dùng hình minh hoạ tạm.
   3. Thêm dự án: copy một khối { ... }, dán thêm, sửa nội dung.
      Xoá dự án: xoá cả khối { ... } đó.
      Nhớ dấu phẩy giữa các khối, và đặt chữ trong dấu "ngoặc kép".
   ============================================================= */

window.MONTAGE_CONFIG = {

  // true  = phủ ảnh theo tông xanh Montage (đồng bộ màu cả quả cầu)
  // false = giữ nguyên màu gốc của ảnh
  tintBlue: true,

  projects: [
    {
      title:  "Triton Crown",
      meta:   "Brand film · Phú Mỹ Hưng · 2026",
      roles:  ["Script development", "AI visual production", "Scene direction"],
      images: []
    },
    {
      title:  "Animas Trio",
      meta:   "Packaging · Zodiac gift box",
      roles:  ["Concept", "Hexagonal dieline", "Illustration", "3D mockup"],
      images: []
    },
    {
      title:  "SuperBrain Edition",
      meta:   "Packaging & app UI concept",
      roles:  ["Packaging concept", "App UI (Figma)", "Design coordination"],
      images: []
    },
    {
      title:  "Đường Đua Săn Lộc",
      meta:   "Campaign video · Tết 2027",
      roles:  ["Video production", "Motion & edit", "Story adaptation"],
      images: []
    },
    {
      title:  "FRENZ Brainband",
      meta:   "Product imagery · Neurotech",
      roles:  ["Art direction", "AI product renders", "Prompt design"],
      images: []
    },
    {
      title:  "CES 2026",
      meta:   "Event content · Las Vegas",
      roles:  ["Social recap", "Press video scripts", "Media tracking"],
      images: []
    }
  ]
};
