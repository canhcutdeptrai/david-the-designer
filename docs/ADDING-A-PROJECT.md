# Thêm một dự án mới

Mọi dự án nằm trong mảng `projects` của [portfolio-data.js](../assets/js/portfolio-data.js). Thêm một object là trang Work, trang chủ và trang case study tự có dự án đó; không phải sửa HTML, CSS hay `portfolio.js`.

## Các bước

1. **Gom nguồn.** Ghi link Figma và link web của dự án vào [PROJECT-SOURCES.md](PROJECT-SOURCES.md). Link Figma chỉ mở được bằng tài khoản của chủ portfolio. Tài liệu của khách hàng không đưa vào repo; đặt ở `_archive/`.
2. **Viết nội dung theo năm tab** ở [CONTENT-GUIDE.md](CONTENT-GUIDE.md) mục 3. Hai tab đầu (Yêu cầu, Bài toán UX) viết trước và viết kỹ nhất.
3. **Chép khung bên dưới** vào cuối mảng `projects`, điền cả `en` và `vi`. Thứ tự trong mảng là thứ tự hiện trên trang; trang chủ hiện bốn dự án đầu.
4. **Ảnh bìa (tuỳ chọn).** Đặt ở `assets/images/<slug>/cover.webp`, ghi `width` và `height` thật của ảnh. Ảnh không phải ảnh dự án thì `caption` phải nói rõ.
5. **Chạy `node tools/check.mjs`.** Sửa hết mục LỖI. Mục CẢNH BÁO cho biết phần nào còn để trống.
6. **Xem trang** ở cả EN và VI, cỡ 1280px và 390px: `python3 -m http.server 4173`, mở `case-study.html?project=<slug>`.
7. **Ghi lại** dòng tương ứng trong [CV-SOURCE-MAP.md](CV-SOURCE-MAP.md) và một mục trong [CHANGELOG.md](CHANGELOG.md).

## Khung dữ liệu

Trường có dấu `// tuỳ chọn` bỏ được; phần còn lại là bắt buộc và bộ kiểm tra sẽ báo lỗi nếu thiếu.

```js
{
  slug: 'ten-du-an',                       // chữ thường, số, gạch nối; không trùng
  title: 'Tên dự án',                      // hoặc { en, vi }
  shortTitle: 'Tên ngắn',
  timeframe: { en: 'Jan 2026 — Present', vi: '01/2026 — Hiện tại' },
  role: 'Product Designer · Business Analyst',
  disciplines: ['design', 'analysis'],     // id trong `capabilities`: analysis, design, systems, ai
  visual: 'market',                        // hình trên thẻ khi không có ảnh bìa
  cover: {                                 // tuỳ chọn
    src: 'assets/images/ten-du-an/cover.webp', width: 1440, height: 960,
    alt: { en: '', vi: '' }, caption: { en: '', vi: '' }
  },
  summary: { en: '', vi: '' },             // hiện trên thẻ và đầu case study

  // 01 Yêu cầu
  business: {
    text: { en: '', vi: '' },              // đoạn dẫn: doanh nghiệp cần gì, vì sao
    context: { en: '', vi: '' },
    goal: { en: '', vi: '' },
    constraint: { en: '', vi: '' }
  },
  facts: [],                               // tuỳ chọn: { value, label }, mỗi dòng phải có trong `sources`
  parties: [],                             // tuỳ chọn: { name, role }
  sources: [],                             // tuỳ chọn: { label, url }

  // 02 Bài toán UX
  ux: {
    text: { en: '', vi: '' },              // đoạn dẫn: trải nghiệm khó ở đâu
    users: { en: '', vi: '' },
    task: { en: '', vi: '' },
    friction: { en: '', vi: '' }
  },

  // 03 Cách tiếp cận
  contributions: [{ en: '', vi: '' }],
  process: {                               // tuỳ chọn
    title: { en: '', vi: '' }, lead: { en: '', vi: '' },
    steps: [{ title: { en: '', vi: '' }, detail: { en: '', vi: '' }, artifact: { en: '', vi: '' } }]
  },

  // 04 Giải pháp
  designDecisions: [{ title: { en: '', vi: '' }, detail: { en: '', vi: '' } }],   // tuỳ chọn
  scenario: {
    title: { en: '', vi: '' }, lead: { en: '', vi: '' },   // để trống thì dùng tiêu đề mặc định
    caption: { en: '', vi: '' },           // bắt buộc khi có `cases`: nói rõ đây là minh hoạ
    inventory: [],                         // tuỳ chọn: { title, detail, caseId }
    cases: []                              // để rỗng thì trang hiện ô "Phần này đang được viết"
  },

  // 05 Kết quả
  outcomes: [{ en: '', vi: '' }],
  deliverables: [{ en: '', vi: '' }],
  disclosure: { en: '', vi: '' }           // phần nào đã lược hoặc dựng lại
}
```

Mô tả đầy đủ từng trường, kể cả `elements`, `cases`, `layers` và `steps`: [DATA-MODEL.md](DATA-MODEL.md). Dự án mẫu đầy đủ nhất là `western-harbour`.

## Khi dự án cần sơ đồ riêng

Một mảng trong `scenario.cases` không có `visual` thì chỉ hiện chữ, và như vậy là đủ để lên trang. Muốn có sơ đồ:

1. Viết một hàm `visual<Tên>(alt, …)` trong [portfolio.js](../assets/js/portfolio.js), cạnh các hàm `visual*` đang có, trả về SVG qua `mmSvg()`.
2. Thêm một dòng `if (item.visual === '<tên>')` vào `scenarioVisual()`.
3. Tô màu bằng các class `.mm-*` có sẵn trong [portfolio.css](../assets/css/portfolio.css); cần class mới thì chỉ dùng biến của `theme.css`.
4. Chữ trong sơ đồ lấy từ khoá `case.vis.*` của [i18n.js](../assets/js/i18n.js), có cả EN và VI.

Sáu sơ đồ hiện có (`shell`, `wall`, `signs`, `maps`, `incident`, `network`) đều vẽ cho dự án đường hầm. Các lớp bản đồ (`layers`) chỉ dùng được ở một mảng cho mỗi dự án.

## Lỗi hay gặp

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Trang case study trắng | Sai cú pháp trong `portfolio-data.js` (thiếu dấu phẩy, dấu `'` trong chuỗi chưa viết thành `\'`) | `node tools/check.mjs` chỉ ra dòng lỗi |
| Hiện tên khoá như `case.vis.xyz` thay cho chữ | Khoá chưa có trong `ui.en` của `i18n.js` | Thêm khoá vào cả `ui.en` và `ui.vi` |
| Đổi ngôn ngữ thì có khoảng trống dưới đoạn chữ | Hai bản dịch lệch số dòng | Viết lại cho hai bản dài gần bằng nhau |
| Dự án không hiện khi lọc ở trang Work | `disciplines` dùng id không có trong `capabilities` | Dùng `analysis`, `design`, `systems`, `ai` |
| Nút "Xem ví dụ" không làm gì | `inventory[].caseId` không khớp `cases[].id` | Sửa cho khớp |
