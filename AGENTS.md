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
5. Skill viết riêng cho dự án: `ux-from-brief`.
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
mục 3; trường dữ liệu: `docs/DATA-MODEL.md`; các bước thêm dự án: `docs/ADDING-A-PROJECT.md`. Skill `case-study` và `ux-from-brief` đưa ra khung khác
thì theo khung này.

## Thiết kế thị giác: giá trị của dự án

Các skill về màu, chữ, lưới, minh hoạ và icon được viết để dựng hệ thống mới từ đầu. Repo này đã có
hệ thống, nên dùng chúng để lấy nguyên tắc và để soát, không để thay giá trị:

| Chủ đề | Skill nói | Dùng |
| --- | --- | --- |
| Màu | `color-system` dựng bảng màu và thang tông mới | Biến sẵn có của `theme.css`. Thiếu màu thì đề xuất với người dùng, không tự thêm |
| Chữ | `typography-scale`, `frontend-design` chọn typeface và thang cỡ mới | Geist và Geist Mono qua `--font-sans`, `--font-mono`; cỡ chữ theo các class đang có. Không tải thêm font |
| Lưới, khoảng cách | `layout-grid` đặt lưới và breakpoint mới | Biến `--p-*` và các mốc 1080, 860, 560px trong `portfolio.css` |
| Icon | `icon-system` dựng bộ icon riêng | Material Icons Outlined đang dùng. Không thêm thư viện icon |
| Minh hoạ | `illustration-style` định nghĩa phong cách | SVG viết thẳng trong mã, tô bằng biến của `theme.css`, theo mẫu các class `.mm-*`. Ảnh minh hoạ phải có nhãn "Minh hoạ" nếu không phải ảnh dự án |
| Nhãn in hoa, số thứ tự mục, chữ mono cho nhãn nhỏ | `frontend-design` coi là dấu hiệu rập khuôn, nên tránh | Giữ ở những chỗ site đang dùng (`.section-kicker`, mục 01–05 của case study). Phần tử mới thì cân nhắc theo skill |
| Chuyển động | `frontend-design` có lời khuyên riêng | Bảng "Chuyển động" ở trên |

`frontend-design` yêu cầu lập kế hoạch thẩm mỹ rồi mới viết mã: áp dụng khi làm phần tử hoặc trang mới.
Không dùng nó làm lý do để đổi phong cách các phần đang có khi người dùng không yêu cầu.

## Chọn skill

| Việc | Skill |
| --- | --- |
| Dựng UX khi đầu vào chưa đủ | `ux-from-brief` (nó tự gọi các skill bên dưới) |
| Bài toán, đối tượng, tiêu chí | `design-brief` |
| Người dùng và động cơ | `user-persona`, `jobs-to-be-done`, `journey-map` |
| Cấu trúc, điều hướng, luồng | `information-architecture`, `user-flow-diagram` |
| Bố cục màn, trạng thái | `wireframe-spec`, `state-machine` |
| Câu chữ giao diện | `ux-writing` |
| Soát UX | `heuristic-evaluation` |
| Viết case study | `case-study`, nhưng khung và quy tắc bảo mật theo `docs/CONTENT-GUIDE.md` |
| Thứ tự nhìn, điểm nhấn của một khối | `visual-hierarchy`; bố cục và lưới thì `layout-grid` |
| Màu, chữ cho phần tử mới | `color-system`, `typography-scale`, nhưng giá trị theo mục "Thiết kế thị giác" |
| Sơ đồ, hình minh hoạ, icon | `illustration-style`, `icon-system` |
| Định hướng thẩm mỹ cho phần tử hoặc trang mới | `frontend-design` |
| Soát phần nhìn của màn đã có | `critique-visual-hierarchy`, `critique-composition`, `critique-color`, `critique-typography` |
| Tìm chỗ nên có chuyển động | `find-animation-opportunities` |
| Viết một chuyển động | `animate`; nhiều phần tử cùng chạy thì `choreograph` |
| Soát, lập kế hoạch sửa chuyển động | `review-animations`, `improve-animations` |
| Chuyển động bị giật | `animation-performance` |
| Định hướng cảm xúc của chuyển động | `motion-design` |

## Cách đọc skill chép từ repo ngoài

Các skill này được giữ nguyên bản để cập nhật bằng cách chép đè. Vì vậy:

- Skill nhắc tới một skill không có trong `ai/playbook/` (ví dụ `pick-ui-library`,
  `remove-animations`, `north-star-vision`, `navigation-patterns`, `presentation-deck`) thì bỏ qua
  lời nhắc đó, không tự cài thêm.
- Mục "Initial Response" trong các skill của Emil (chỉ trả một câu chào rồi chờ) không áp dụng.
  Vào việc ngay.
- `motion-design` gợi ý kết nối Creator MCP để xuất file: chỉ nêu khi người dùng yêu cầu file
  MP4, GIF hay Lottie.
- `user-persona`, `journey-map`, `jobs-to-be-done` giả định có dữ liệu nghiên cứu. Khi chưa có,
  kết quả phải ghi rõ là giả thuyết, theo `ux-from-brief`.
- Sửa nội dung một skill chép ngoài thì ghi lại ở `ai/playbook/SOURCES.md`, nếu không lần cập
  nhật sau sẽ ghi đè mất.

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
