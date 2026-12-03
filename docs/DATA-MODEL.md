# Cấu trúc dữ liệu

Nội dung động của site nằm trong một object duy nhất, `window.PORTFOLIO_DATA`, ở `assets/js/portfolio-data.js`. `assets/js/portfolio.js` đọc object này để render header, footer, thẻ dự án, case study, kinh nghiệm và hồ sơ.

Phần chữ còn lại (tiêu đề trang, đoạn giới thiệu, thẻ dịch vụ) viết thẳng trong từng file HTML; bản tiếng Việt của chúng nằm ở `assets/js/i18n.js`.

## Chuỗi song ngữ

Trường nào hiện ra trang đều nhận một trong hai dạng:

```js
title: 'BeeTrade AI Trading Platform'                      // dùng chung cho cả hai ngôn ngữ
summary: { en: 'A data-heavy trading…', vi: 'Trải nghiệm giao dịch…' }   // song ngữ
```

Dùng chuỗi thường cho tên riêng, tên công ty, tên công cụ. Phần tử trong mảng (`skills[]`, `contributions[]`, `education[]`…) cũng theo quy tắc này. Thiếu `vi` thì trang hiện bản `en`.

## `person`

| Trường | Ý nghĩa | Hiện ở |
|---|---|---|
| `name`, `initials` | Tên và chữ viết tắt cho logo | Header, footer |
| `location`, `languages` | Nơi làm việc, ngôn ngữ | Footer |
| `email` | Email liên hệ | Footer, mọi phần tử có `data-person-email` |
| `preferredName`, `title`, `summary`, `yearsProduct`, `yearsBA` | Tên gọi, chức danh, câu định vị, số năm kinh nghiệm | Chưa được `portfolio.js` đọc. Các chữ này đang viết thẳng trong HTML, sửa ở đây không đổi gì trên trang |

## `capabilities[]`

Bốn mảng năng lực. `id` của mỗi mảng được dự án tham chiếu qua `disciplines`.

| Trường | Ý nghĩa |
|---|---|
| `id` | Khoá: `design`, `analysis`, `ai`, `systems` |
| `number` | Số thứ tự hiển thị (`01`…`04`) |
| `title`, `statement` | Tên và một câu mô tả |
| `icon` | Tên icon Material Icons Outlined |
| `skills[]` | Danh sách kỹ năng, hiện dạng thẻ |

## `projects[]`

Mỗi object là một dự án. Thêm object mới thì trang Work và Case study tự có. Các bước và khung mẫu để chép: [ADDING-A-PROJECT.md](ADDING-A-PROJECT.md). Sau khi sửa, chạy `node tools/check.mjs` để bắt trường thiếu, bản dịch thiếu và tham chiếu sai.

| Trường | Ý nghĩa |
|---|---|
| `slug` | Khoá trên URL: `case-study.html?project=<slug>`. Chữ thường, gạch nối, không trùng |
| `title`, `shortTitle` | Tên đầy đủ và tên ngắn |
| `timeframe` | Thời gian, dạng chữ tự do |
| `role` | Vai trò trong dự án |
| `disciplines[]` | Các `id` trong `capabilities` |
| `visual` | Kiểu hình minh hoạ trên thẻ khi không có `cover`: `control` và `api` có bố cục riêng, giá trị khác dùng bố cục mặc định |
| `cover` | Tuỳ chọn. `src`, `width`, `height`, `alt`, `caption` cho ảnh bìa trên thẻ và đầu case study |
| `summary` | Một đoạn tóm tắt, hiện trên thẻ |
| `business` | Yêu cầu (mục 01): `text` là đoạn dẫn, cùng ba dòng `context`, `goal`, `constraint`. Nhãn của ba dòng nằm ở `case.biz.*` trong `i18n.js` |
| `ux` | Bài toán UX (mục 02): `text` là đoạn dẫn, cùng ba dòng `users`, `task`, `friction`. Nhãn nằm ở `case.uxp.*` |
| `contributions[]` | Trách nhiệm chính (mục 03) |
| `designDecisions[]` | Tuỳ chọn. Mỗi mục gồm `title` và `detail` song ngữ, hiện ở đầu mục 04 |
| `process` | Tuỳ chọn, mục 03. `title` và `lead` thành tiêu đề của mục; `steps[]` với `title`, `detail`, `artifact` cho mỗi bước |
| `elements[]` | Tuỳ chọn, mục 04. `id`, `title` và `detail` cho ví dụ UI tương tác. `signal` dùng ba trạng thái tín hiệu. `device` dùng thiết bị mẫu của `caseId`. `plan` dùng dữ liệu so sánh của `stepId` trong `caseId` |
| `deliverables[]` | Sản phẩm bàn giao (mục 05) |
| `outcomes[]` | Kết quả định tính (mục 05) |
| `disclosureValue` | Tuỳ chọn. Nhãn phạm vi công khai ở phần mở đầu |
| `disclosure` | Ghi chú về phần đã lược vì bảo mật |

Mọi case study có đúng năm mục, theo thứ tự cố định: 01 Yêu cầu (`business`, kèm `facts`, `parties`, `sources`), 02 Bài toán UX (`ux`), 03 Cách tiếp cận (`contributions`, kèm `process` nếu có), 04 Giải pháp (`designDecisions`, `elements`, `scenario`), 05 Kết quả (`outcomes`, `deliverables`, `disclosure`). Trường tuỳ chọn nào thiếu thì khối con tương ứng không hiện; mục lục và số thứ tự không đổi.

Các trường dưới đây có ở mọi dự án. Hiện chỉ `western-harbour` có nội dung; ba dự án còn lại để mảng rỗng và chuỗi rỗng, trang hiện ô giữ chỗ "Phần này đang được viết" (`case.empty`) cho tới khi điền.

Khối "Bối cảnh công khai" hiện ô giữ chỗ khi cả `facts` và `parties` đều rỗng. Khối "Mô phỏng tương tác" hiện ô giữ chỗ khi `scenario.cases` rỗng; `title` và `lead` rỗng thì dùng câu mặc định `case.scenarioTitle`, `case.scenarioLead`.

| Trường | Ý nghĩa | Hiện ở |
|---|---|---|
| `facts[]` | Số liệu công khai của dự án: `{ value, label }`. Mỗi dòng phải có trong `sources` | Khối "Bối cảnh công khai" trong mục 01 |
| `parties[]` | Các bên tham gia: `{ name, role }`. Dòng cuối là vai trò của chủ portfolio | Bảng "Các bên tham gia" trong mục 01 |
| `sources[]` | Nguồn công khai: `{ label, url }` | Dòng nguồn dưới bảng các bên |
| `scenario` | `title`, `lead` (tiêu đề và đoạn dẫn của mục 04), `caption`, `initialCase` (ID mảng mở đầu, tuỳ chọn), `inventory[]` (tuỳ chọn: danh mục những gì prototype bao quát, mỗi dòng gồm `title`, `detail`, `caseId` trỏ tới một mảng) và `cases[]`. Mỗi mảng gồm `id`, `name` (nhãn chip), `title`, `text`, `points[]` và tuỳ chọn `visual`, `alt`, `steps[]`, `layers[]`, `nodes[]` (`tone`, `label`) | Khối "Mô phỏng tương tác" trong mục 04 |

`visual` của một mảng nhận `shell`, `wall`, `signs`, `maps`, `incident`, `network`: các sơ đồ SVG vẽ trong `portfolio.js` (nhóm hàm `visual*`), đều thuộc dự án hầm. Bỏ trống `visual` thì mảng chỉ có chữ. `maps` cần `layers[]` với `id` thuộc `vent`, `light`, `power`, `water`, `other`; `network` nhận tối đa tám `nodes[]`. Sơ đồ là dựng để minh hoạ, nên `caption` phải nói rõ điều đó. Nhãn chữ trong sơ đồ nằm ở `case.vis.*` của `i18n.js`.

- `layers[]` gồm `id`, `label`, `note` và `device` tuỳ chọn gồm `name`, `area`, `state`. Chọn lớp để xem vị trí đánh dấu và thông tin thiết bị mẫu.
- `steps[]` gồm `id`, `name`, `status`, `title`, `text` và `fields[]` với các cặp `label`, `value`. Bước so sánh dùng `comparison.current` và `comparison.proposed` để hiển thị hai phương án cạnh nhau.

Thứ tự trong mảng là thứ tự hiển thị. Dự án đầu tiên là dự án mặc định khi `slug` trên URL không khớp.

## `experience[]`

| Trường | Ý nghĩa |
|---|---|
| `period` | Khoảng thời gian |
| `title` | Chức danh |
| `organization` | Công ty hoặc nhóm công ty |
| `summary` | Một câu mô tả phạm vi công việc |

## Các danh sách còn lại

`education[]`, `certifications[]`, `tools[]`, `activities[]` — đều là mảng chuỗi (thường hoặc song ngữ), hiện ở trang Profile.

## Quy ước

- Mọi chuỗi đều được escape HTML trước khi chèn vào trang, nên không viết thẻ HTML trong dữ liệu.
- Không đưa số liệu, tên khách hàng hay ảnh màn hình chưa được phép công khai. Quy tắc đầy đủ ở [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
- Khi thêm hoặc sửa một tuyên bố lấy từ CV, ghi lại nguồn ở [CV-SOURCE-MAP.md](CV-SOURCE-MAP.md).
