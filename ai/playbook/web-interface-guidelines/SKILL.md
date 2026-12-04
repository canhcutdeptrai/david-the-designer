---
name: web-interface-guidelines
description: Soát kỹ thuật một trang hoặc một khối giao diện theo Web Interface Guidelines của Vercel — accessibility, focus, form, chuyển động, chữ, ảnh, hiệu năng, điều hướng, vùng chạm. Dùng ở bước soát cuối sau khi sửa HTML, CSS hoặc JS, hoặc khi được bảo "soát accessibility", "audit giao diện", "review UI".
---

# Web Interface Guidelines

Danh sách luật nằm ở [GUIDELINES.md](GUIDELINES.md), chép nguyên bản từ
https://github.com/vercel-labs/web-interface-guidelines (file `command.md`). File này chỉ nói cách
dùng danh sách đó trong repo portfolio.

## Cách dùng

1. Đọc trọn [GUIDELINES.md](GUIDELINES.md).
2. Soát các file vừa sửa: file HTML ở gốc repo, `assets/css/portfolio.css`, `assets/js/portfolio.js`.
   Giao diện của case study do `portfolio.js` dựng thành chuỗi HTML, nên soát cả các chuỗi đó.
3. Báo kết quả theo dạng `file:dòng`, mỗi lỗi một dòng, lỗi nặng trước.

## Khi luật không khớp với site

- Luật viết theo React (`<Link>`, `onKeyDown`, hydration, virtualize danh sách): site là HTML và JS
  thuần, nên áp dụng ý của luật (dùng `<a>` cho điều hướng, `<button>` cho hành động) và bỏ phần
  riêng của React.
- Luật về chuyển động: con số lấy từ bảng "Chuyển động" của `AGENTS.md`.
- Luật về dark mode, form và URL trạng thái chỉ áp dụng khi trang có các thứ đó.
- Luật về câu chữ (kiểu viết hoa, dấu câu): `../site-copy/SKILL.md` thắng.
- Phần nhìn (thứ tự nhìn, bố cục, màu) soát theo `../site-design/SKILL.md`; bài này chỉ lo phần kỹ thuật.
