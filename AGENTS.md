# david-the-designer

Portfolio tĩnh của Van The Duy: HTML/CSS/JS thuần, không build step, không thư viện, không CDN.
Cấu trúc file và cách sửa nội dung: [README.md](README.md). File này chỉ ghi luật phân xử khi các
nguồn chỉ dẫn mâu thuẫn nhau.

File này dành cho mọi công cụ AI làm việc trong repo (Claude Code, Codex, Cursor, Gemini CLI, Copilot…),
không riêng công cụ nào. `CLAUDE.md` chỉ là một dòng trỏ về đây; luật chỉ sửa ở file này.

## Bộ hướng dẫn (Design Playbook)

Các bài hướng dẫn theo từng loại việc (còn gọi là skill) nằm ở `ai/playbook/<tên>/SKILL.md`, viết bằng
Markdown thường nên công cụ nào cũng đọc được. Mục lục và cách dùng: [ai/PLAYBOOK.md](ai/PLAYBOOK.md).

- Trước khi bắt đầu một việc, tra [ai/PLAYBOOK.md](ai/PLAYBOOK.md) hoặc bảng "Chọn skill" bên dưới, rồi đọc
  trọn bài tương ứng và các file kèm theo.
- Công cụ tự nạp skill (Claude Code đọc qua `.claude/skills`, là liên kết tới `ai/playbook`) thì không cần
  đọc tay. Công cụ không tự nạp thì đọc file như một tài liệu bắt buộc của việc đó.
- Bài hướng dẫn nói khác file này thì file này thắng, theo thứ tự ưu tiên bên dưới.

## Thứ tự ưu tiên

Khi hai nguồn nói khác nhau, nguồn đứng trên thắng:

1. Lời người dùng trong phiên làm việc.
2. File này.
3. Tài liệu dự án: `README.md`, `docs/CONTENT-GUIDE.md`, `docs/DATA-MODEL.md`, `docs/ADDING-A-PROJECT.md`.
4. Mã đang chạy: biến trong `assets/css/theme.css`, biến `--p-*` và các class trong `assets/css/portfolio.css`.
5. Bài viết riêng cho dự án: `ux-from-brief`, `case-study-writing`, `site-copy`, `site-design`.
6. Skill chép từ repo ngoài (danh sách ở `ai/playbook/SOURCES.md`).
7. Skill của plugin cài ở cấp người dùng.

## Ràng buộc kỹ thuật, thắng mọi skill

- Không thêm thư viện, framework, CDN hay bước build. Skill nào gợi ý React, Motion, GSAP, Tailwind,
  Base UI thì lấy nguyên tắc, viết lại bằng CSS và JS thuần.
- Một nguồn giá trị cho mỗi thứ: màu, font, bo góc, bóng lấy từ biến của `theme.css`; khoảng cách,
  đường cong và lớp xếp chồng riêng của site là biến `--p-*` ở mục 1 của `portfolio.css`.
  Không tạo bộ biến song song, không viết mã màu trực tiếp.
- Mọi chữ hiện ra trang có đủ bản EN và VI, độ dài gần bằng nhau (lý do ở README, mục "Hai ngôn ngữ").
- Không công bố số liệu, tên khách hàng, trích dẫn hay kết quả chưa có nguồn (`docs/CONTENT-GUIDE.md`).

## Chuyển động: giá trị của dự án

Các skill về motion đưa ra con số khác nhau. Trong repo này dùng bộ dưới đây, đã có sẵn ở mục
"15. Chuyển động" của `portfolio.css`:

| Việc | Giá trị |
| --- | --- |
| Đường cong | `var(--p-ease)` cho mọi chuyển động vào và phản hồi. Không định nghĩa `--ease-out` hay `--ease-in-out` mới |
| Hover, đổi màu | 150–200ms |
| Nhấn | `scale(.97)`, 160ms |
| Hiện dần khi cuộn | 500ms, dịch 16px, mỗi phần chạy một lần |
| Phần mở đầu trang | 600ms, dịch 12px |
| Khoảng trễ so le | 70, 60, 50, 40, 30ms (ngắn dần), tổng không quá 250ms |
| Hòa mờ chuyển trang, lọc, đổi ngôn ngữ | 200ms |
| Thuộc tính được phép | `transform`, `opacity` |
| Giảm chuyển động | Giữ độ mờ, bỏ dịch chuyển và vòng lặp |

Khi `motion-design` (LottieFiles) và nhóm skill của Emil Kowalski nói ngược nhau:

| Chủ đề | `motion-design` nói | Nhóm Emil nói | Dùng |
| --- | --- | --- | --- |
| Đường cong khi thoát | ease-in (tăng tốc) | Không bao giờ ease-in | Emil |
| Thời lượng UI | Thẻ 200–350ms, chuyển trang 400–600ms | UI dưới 300ms | Bảng giá trị ở trên |
| Số lớp chuyển động | Luôn đủ ba lớp chính, phụ, nền | Tiết chế, một lần xuất hiện cho mỗi khối | Emil |
| So le | 50–100ms, tổng dưới 500ms | 30–80ms, tổng dưới 300ms | Bảng giá trị ở trên |
| Nảy, vượt đà | Tuỳ cá tính, tới 30% | Gần như không dùng cho UI | Không nảy |

`motion-design` dùng để chọn cá tính, cảm xúc và cách kể chuyện của chuyển động. Con số và cách viết
mã theo bảng trên và theo nhóm Emil.

## Mỗi thứ sửa ở một nơi

| Thứ cần sửa | Nơi duy nhất |
| --- | --- |
| Nội dung dự án, hồ sơ, năng lực | `assets/js/portfolio-data.js` |
| Nhãn do script sinh ra (tên tab, nhãn dòng, chữ trong sơ đồ) | `ui.en` và `ui.vi` trong `assets/js/i18n.js`, luôn thêm cả hai |
| Chữ viết thẳng trong HTML | File HTML (bản EN) và `vi` trong `i18n.js` |
| Cách dựng trang, sơ đồ SVG | `assets/js/portfolio.js` |
| Màu, font, bo góc, bóng | `assets/css/theme.css` |
| Bố cục, khoảng cách, chuyển động | `assets/css/portfolio.css` |

Không chép nội dung dự án vào `portfolio.js` hay HTML. Không thêm file dữ liệu, file CSS hay file JS mới
khi chưa bàn với người dùng: mỗi file mới phải được nạp ở cả sáu trang HTML.

Nhiều phiên AI có thể cùng sửa repo. Trước khi sửa một file lớn, đọc lại đoạn sắp sửa; chỉ commit file
do chính phiên mình thay đổi (`git add <file>`, không `git add -A`).

## Khung case study

Mọi case study, kể cả dự án thêm sau này, có đúng năm tab theo thứ tự: 01 Yêu cầu (Requirements),
02 Bài toán UX (UX Research), 03 Cách tiếp cận (Approach), 04 Giải pháp (Solution), 05 Kết quả (Outcomes).
Không thêm, bớt hay đổi tên tab khi người dùng chưa yêu cầu. Nội dung từng tab: `docs/CONTENT-GUIDE.md`
mục 3; trường dữ liệu: `docs/DATA-MODEL.md`; các bước thêm dự án: `docs/ADDING-A-PROJECT.md`; cách viết
từng tab: bài `case-study-writing`.

## Thiết kế thị giác

Cách thiết kế và danh sách soát nằm ở bài `site-design`; định hướng thẩm mỹ ở `frontend-design`.
Hai bài này chạy trong các giới hạn sau.

| | Luật |
| --- | --- |
| Cố định, không đổi khi người dùng chưa yêu cầu | Màu và biến của `theme.css`; hai họ chữ Geist và Geist Mono; bộ icon Material Icons Outlined; biến `--p-*` và các mốc 1080, 860, 560px; không thư viện |
| Tự do ở khối hoặc trang mới | Bố cục và tỉ lệ; dùng cỡ và độ đậm của chữ làm điểm nhấn; mật độ; sơ đồ, minh hoạ, mô phỏng tương tác bằng SVG và HTML; không buộc mọi nội dung nằm trong thẻ |
| Không nhân thêm ra chỗ mới | Thẻ bo góc giống hệt nhau cho mọi nội dung; nhãn in hoa chữ mono trên mọi tiêu đề; số thứ tự cho nội dung không phải trình tự |
| Phần đang có | Chỉ đổi khi người dùng yêu cầu, hoặc khi đang làm lại đúng khối đó |

`frontend-design` gợi ý chọn bảng màu và typeface riêng cho từng dự án: trong repo này bỏ qua hai phần
đó, áp dụng phần còn lại (bố cục, cấu trúc, chữ làm điểm nhấn, tiết chế, tự phê bình).

## Chọn skill

Bộ hướng dẫn có 15 bài. Bốn bài viết riêng cho dự án, mười một bài chép từ repo ngoài.

| Việc | Bài |
| --- | --- |
| Dựng UX khi đầu vào chưa đủ (bài toán, người dùng, luồng, bố cục, trạng thái) | `ux-from-brief` |
| Viết hoặc làm lại một case study | `case-study-writing` |
| Viết, sửa, dịch bất kỳ chữ nào hiện ra trang | `site-copy` |
| Biên tập và soát bản tiếng Anh sau khi viết | `copy-editing`, rồi `humanizer`; luật của `site-copy` thắng |
| Thiết kế hoặc soát phần nhìn của một khối, một trang, một sơ đồ | `site-design` |
| Soát kỹ thuật: accessibility, focus, vùng chạm, ảnh, hiệu năng | `web-interface-guidelines` |
| Định hướng thẩm mỹ cho khối hoặc trang mới | `frontend-design` |
| Tìm chỗ nên có chuyển động | `find-animation-opportunities` |
| Viết một chuyển động | `animate`; nhiều phần tử cùng chạy thì `choreograph` |
| Soát, lập kế hoạch sửa chuyển động | `review-animations`, `improve-animations` |
| Chuyển động bị giật | `animation-performance` |
| Định hướng cảm xúc của chuyển động | `motion-design` |

Một việc chạm nhiều mảng thì đọc theo thứ tự: nội dung (`case-study-writing`, `site-copy`), rồi phần
nhìn (`site-design`), rồi chuyển động.

## Cách đọc skill chép từ repo ngoài

Mười một bài chép ngoài (`frontend-design`, `web-interface-guidelines`, `copy-editing`, `humanizer` và bảy
bài chuyển động) được giữ gần nguyên bản để cập nhật bằng cách chép đè. Vì vậy:

- Bài nhắc tới React, Motion, GSAP, Tailwind, Lottie hay thư viện khác: lấy nguyên tắc, viết lại bằng
  CSS và JS thuần.
- Bài nhắc tới một bài không có trong `ai/playbook/` (ví dụ `pick-ui-library`, `remove-animations`):
  bỏ qua lời nhắc đó, không tự cài thêm.
- Con số về chuyển động trong các bài này không dùng; dùng bảng "Chuyển động" ở trên.
- `copy-editing` và `humanizer` chỉ dùng cho bản tiếng Anh, và chỉ sau khi đã viết theo `site-copy`.
  `copy-editing` viết cho trang marketing: bỏ phần chấm điểm thuyết phục, CTA bán hàng và các bài nó
  trỏ tới (`copywriting`, `cro`…); không tạo file `.agents/product-marketing.md` mà nó nhắc.
- `web-interface-guidelines` viết theo React: áp dụng ý của luật cho HTML và JS thuần.
- `motion-design` gợi ý kết nối Creator MCP để xuất file: chỉ nêu khi người dùng yêu cầu file
  MP4, GIF hay Lottie.
- Sửa nội dung một bài chép ngoài thì ghi lại ở `ai/playbook/SOURCES.md`, nếu không lần cập nhật sau
  sẽ ghi đè mất. Hiện đã sửa một chỗ: bỏ mục "Initial Response" khỏi sáu bài của Emil Kowalski.

## Skill của plugin (chỉ áp dụng cho Claude Code)

- Nhóm `om-pd:*` viết cho sản phẩm 1HUB (token `--utui-*`, thư mục `ds/`, `screens/`). Không áp dụng
  luật của nhóm này cho repo portfolio, trừ khi người dùng gọi đích danh.
- `ui-ux-pro-max:*` chỉ dùng để tham khảo bảng màu, font, phong cách. Giá trị thật vẫn lấy từ `theme.css`.
- Trùng tên việc (ví dụ câu chữ giao diện): dùng skill trong `ai/playbook/` của repo này.

## Kiểm tra trước khi báo xong

- `node tools/check.mjs` không báo lỗi. Thêm trường dữ liệu, sơ đồ hay khoá giao diện mới thì bổ sung
  phép kiểm tương ứng vào script này.
- `python3 -m http.server 4173` rồi mở từng trang ở cả EN và VI, cỡ 1280px và 390px.
- Sửa CSS hoặc JS xong: không lỗi console, không cuộn ngang, không phần tử nào kẹt ở trạng thái ẩn.
- Sửa câu chữ: hai bản xuống cùng số dòng trên desktop.
