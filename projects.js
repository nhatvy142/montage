/* =============================================================
   ✏️  DỰ ÁN CỦA MONTAGE · CẬP NHẬT Ở ĐÂY
   -------------------------------------------------------------
   File này quyết định các hình trên QUẢ CẦU (Universe) và phần
   SELECTED WORK. Không cần đụng vào index.html.

   Cách dễ nhất: mở trang  editor.html  (trình chỉnh sửa có giao
   diện), điền thông tin, bấm "Tải projects.js" rồi thay file này.

   Hoặc sửa tay:
   1. Up ảnh vào thư mục  work/  (ảnh ngang, JPG 16:9 ~1600x900, < 300KB)
   2. Mỗi dự án là một khối { ... } bên dưới:
        title  : tên dự án
        meta   : dòng mô tả ngắn (loại hình · khách hàng · năm)
        roles  : các việc Montage đã làm
        images : đường dẫn ảnh, ví dụ ["work/triton-1.jpg","work/triton-2.jpg"]
                 Ảnh đầu tiên là ảnh bìa. Để trống [] = dùng hình minh hoạ tạm.
        video  : (không bắt buộc) link YouTube, ví dụ "https://www.youtube.com/watch?v=xxxxxxxxxxx"
                 Có video thì ảnh hiện nút ▶, bấm vào là phát clip ngay trong khung.
                 Có video mà images để trống [] thì tự lấy thumbnail của YouTube.
   3. Thêm dự án: copy một khối { ... }, dán thêm, sửa nội dung.
      Xoá dự án: xoá cả khối { ... } đó.
      Nhớ dấu phẩy giữa các khối, và đặt chữ trong dấu "ngoặc kép".
   ============================================================= */

window.MONTAGE_CONFIG = {

  // true  = phủ ảnh theo tông xanh Montage (đồng bộ màu cả quả cầu)
  // false = giữ nguyên màu gốc của ảnh
  tintBlue: false,

  projects: [
    {
      title:  "Manulife",
      meta:   "Boundless Tomorrow · Event KV & motion · 2026",
      roles:  ["Key visual", "Motion design", "LED stage visual"],
      images: ["work/manulife-1.jpg", "work/manulife-2.jpg"]
    },
    {
      title:  "Castrol CRB Turbomax",
      meta:   "Hội nghị Tàu Cá 2026 · Event KV & LED · 2026",
      roles:  ["Key visual", "LED looping video", "Multi-format resize"],
      images: ["work/castrol-1.jpg", "work/castrol-2.jpg"]
    },
    {
      title:  "FRENZ at CES 2026",
      meta:   "SuperBrain x Tonino Lamborghini · Best of CES · Jan 2026",
      roles:  ["Project management", "PR & media tracking", "Event recap content"],
      images: ["work/ces2026-1.jpg", "work/ces2026-2.jpg"]
    },
    {
      title:  "FRENZ at CES 2025",
      meta:   "FocusFlow · CES Innovation Award, Digital Health · Jan 2025",
      roles:  ["Booth standee", "Award visuals", "Event collateral"],
      images: ["work/ces2025-2.jpg", "work/ces2025-1.jpg"]
    },
    {
      title:  "FRENZ at CES 2023",
      meta:   "Global launch · CES Innovation Award, Wearables · Jan 2023",
      roles:  ["Launch key visuals", "Product hero & lifestyle", "CES video assets"],
      images: ["work/frenz-1.jpg", "work/frenz-2.jpg"]
    },
    {
      title:  "Concerto SleepSuite",
      meta:   "3D kit & packaging concept · Earable · 2026",
      roles:  ["Concept direction", "3D in-case layout", "Prototype planning"],
      images: ["work/concerto-1.jpg", "work/concerto-2.jpg"]
    },
    {
      title:  "FRENZ Website & Ads",
      meta:   "Web design · Earable · 2024",
      roles:  ["Website UI (PC & mobile)", "Ad creatives", "Leaflet & postcard"],
      images: ["work/frenz-web-1.jpg", "work/frenz-3.jpg"]
    },
    {
      title:  "Animas Trio",
      meta:   "Board game & packaging · Zodiac gift box",
      roles:  ["Concept", "Hexagonal board art", "Box & dieline", "Production"],
      images: ["work/animas-1.jpg"]
    },
    {
      title:  "ABCsport",
      meta:   "Product photography & retouch · Massage chair",
      roles:  ["Art direction", "Color grading", "Retouch"],
      images: ["work/abcsport-1.jpg"]
    },
    {
      title:  "Việt Nam Ơi! Đánh Bay Covid",
      meta:   "PR & music video · Minh Beta x Ministry of Health · 2020",
      roles:  ["Sponsor proposal & PR plan", "MV production liaison", "TikTok & Metub viral push"],
      images: ["work/covid-1.jpg", "work/covid-2.jpg"],
      video:  "https://www.youtube.com/watch?v=tSiK7U46PfA"
    },
    {
      title:  "VinSmart Factory",
      meta:   "Factory introduction film · VinSmart, Hòa Lạc",
      roles:  ["Production team lead", "Pre-shoot & shoot", "Client liaison to final cut"],
      images: ["work/vinsmart-1.jpg", "work/vinsmart-2.jpg"],
      video:  "https://www.youtube.com/watch?v=3CHuY9yskOE"
    },
    {
      title:  "Digital Transformation Series",
      meta:   "3-episode video series · Chuyển Đổi Số Việt Nam",
      roles:  ["Production", "Animation", "Editing"],
      images: ["work/digital-1.jpg", "work/digital-2.jpg"],
      video:  "https://www.youtube.com/watch?v=0lFOsYvB4zM"
    },
    {
      title:  "Malta Citizenship by Investment",
      meta:   "Event creative · WAHAAT",
      roles:  ["Event creative concept", "Design & delivery", "POSM art standards"],
      images: ["work/malta-1.jpg"]
    },
    {
      title:  "Triton Crown",
      meta:   "Brand film · Phú Mỹ Hưng · 2026",
      roles:  ["Script development", "AI visual production", "Scene direction"],
      images: []
    },
    {
      title:  "SuperBrain Edition",
      meta:   "Packaging & app UI concept",
      roles:  ["Packaging concept", "App UI (Figma)", "Design coordination"],
      images: ["work/superbrain-1.jpg"],
      video:  "https://www.youtube.com/watch?v=-HMeH0YAFMk"
    },
    {
      title:  "Đường Đua Săn Lộc",
      meta:   "Campaign video · Tết 2027",
      roles:  ["Video production", "Motion & edit", "Story adaptation"],
      images: []
    }
  ]
};
