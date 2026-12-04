# Lịch sử thay đổi và cấu trúc dự án

File này dùng để quản lý và theo dõi cấu trúc của repo. Phần đầu là cấu trúc hiện tại, phần sau là lịch sử thay đổi, mới nhất ở trên. Mỗi lần thêm dự án, đổi cấu trúc hay thêm skill thì ghi một mục vào phần "Lịch sử".

Cập nhật lần cuối: 2026-12-03.

## 1. Cấu trúc hiện tại

### Site (được deploy)

| Thành phần | File | Ghi chú |
|---|---|---|
| Sáu trang | `index.html`, `work.html`, `case-study.html`, `services.html`, `profile.html`, `contact.html` | Mỗi trang nạp ba file CSS và ba file JS bên dưới |
| Nội dung | `assets/js/portfolio-data.js` | Hồ sơ, bốn nhóm năng lực, bốn dự án, kinh nghiệm. Song ngữ `{ en, vi }` |
| Từ điển | `assets/js/i18n.js` | 90 khoá giao diện (`ui.en`, `ui.vi`) và bản tiếng Việt của chữ trong HTML (`vi`) |
| Máy dựng trang | `assets/js/portfolio.js` | Header, footer, thẻ dự án, case study năm tab, sáu sơ đồ SVG, đổi ngôn ngữ, chuyển động |
| Giá trị gốc | `assets/css/theme.css` | Màu, font, bo góc, bóng |
| Nền | `assets/css/base.css` | Reset và vài utility |
| Style của site | `assets/css/portfolio.css` | Biến `--p-*`, mọi bố cục, mục "15. Chuyển động" |
| Font, ảnh | `assets/fonts/`, `assets/images/<slug>/` | Tự host, không CDN |

### Dự án trong portfolio

| Slug | Tab 01–03, 05 | Tab 04 Giải pháp |
|---|---|---|
| `beetrade` | Đủ | Chưa có mô phỏng, chưa có bối cảnh công khai (đang hiện ô giữ chỗ) |
| `western-harbour` (Yunex OMCS) | Đủ, có bối cảnh công khai và nguồn | Bốn quyết định thiết kế, ba thành phần UI, danh mục prototype sáu thẻ, sáu mảng mô phỏng |
| `sme-transformation` | Đủ | Chưa có mô phỏng, chưa có bối cảnh công khai |
| `tribe-fintech` | Đủ | Chưa có mô phỏng, chưa có bối cảnh công khai |

Khung năm tab, cố định cho mọi dự án: 01 Yêu cầu, 02 Bài toán UX, 03 Cách tiếp cận, 04 Giải pháp, 05 Kết quả.

### Tài liệu và công cụ (không deploy)

| File | Vai trò |
|---|---|
| `README.md` | Cấu trúc file, cách sửa nội dung, hai ngôn ngữ, deploy |
| `AGENTS.md` | Luật cho mọi công cụ AI (`CLAUDE.md` chỉ trỏ về đây): thứ tự ưu tiên, mỗi thứ sửa ở một nơi, khung case study, giá trị chuyển động và thị giác, cách chọn skill |
| `docs/ADDING-A-PROJECT.md` | Bảy bước thêm dự án mới, khung dữ liệu để chép, bảng lỗi hay gặp |
| `docs/CONTENT-GUIDE.md` | Cách viết case study, khung năm tab, bảo mật |
| `docs/DATA-MODEL.md` | Từng trường trong `portfolio-data.js` |
| `docs/PROJECT-SOURCES.md` | Link Figma và nguồn web theo dự án. Link Figma chỉ mở được bằng tài khoản của chủ portfolio |
| `docs/CV.md`, `docs/CV-SOURCE-MAP.md` | Hồ sơ gốc và phần nào đã đưa lên site |
| `docs/ARCHIVE.md` | Những gì đã gỡ khỏi repo và cách lấy lại |
| `tools/check.mjs` | Bộ kiểm tra cấu trúc, chạy bằng `node tools/check.mjs` |
| `ai/PLAYBOOK.md` | Mục lục Design Playbook: việc nào đọc bài hướng dẫn nào. File đầu tiên một công cụ AI cần mở sau `AGENTS.md` |
| `ai/playbook/` | 15 bài hướng dẫn (skill), nguồn và giấy phép ở `SOURCES.md` |

### Design Playbook (bộ skill)

| Nhóm | Bài | Nguồn |
|---|---|---|
| Riêng của dự án | `ux-from-brief`, `case-study-writing`, `site-copy`, `site-design` | Viết cho repo này |
| Định hướng thẩm mỹ | `frontend-design` | anthropics/skills |
| Soát chất lượng | `web-interface-guidelines` | vercel-labs/web-interface-guidelines |
| Soát chất lượng | `copy-editing` | coreyhaines31/marketingskills |
| Soát chất lượng | `humanizer` | blader/humanizer |
| Chuyển động | `motion-design` | lottiefiles/motion-design-skill |
| Chuyển động | `find-animation-opportunities`, `animate`, `choreograph`, `review-animations`, `improve-animations`, `animation-performance` | emilkowalski/skills |

Khi các bài nói khác nhau hoặc khác với site, `AGENTS.md` quyết định: màu, chữ, icon và con số chuyển động luôn lấy từ site; bố cục và cách trình bày của khối mới thì được tự do theo `site-design` và `frontend-design`.

## 2. Lịch sử

### 2026-12-04 · Thêm ba bài soát chất lượng (15 bài)

Chọn sau khi tải và đọc bảy repo ứng viên; ba bài này có nội dung cụ thể và mỗi bài gắn vào đúng một bước soát.

| Bài | Gắn vào | Giới hạn |
|---|---|---|
| `web-interface-guidelines` (Vercel, MIT) | Bước soát kỹ thuật cuối của `site-design` | Luật viết theo React, áp dụng ý cho HTML và JS thuần |
| `copy-editing` (coreyhaines31/marketingskills, MIT) | Biên tập bản tiếng Anh trong `site-copy` | Bỏ phần chấm điểm bán hàng |
| `humanizer` (blader, MIT) | Gỡ giọng máy viết khỏi bản tiếng Anh trong `site-copy` | Không xử lý tiếng Việt |

Đã xem nhưng chưa thêm: `Leonxlnx/taste-skill` và `pbakaus/impeccable` (trùng vai với `frontend-design` và `site-design`, nên thử trên một khối thật trước); `ibelick/ui-skills` và `vercel-labs/agent-skills` (không hợp site tĩnh).

### 2026-12-03 · Gọt Design Playbook từ 30 xuống 12 bài

Lý do: kết quả AI làm ra chưa tốt ở cả phần nhìn, câu chữ và case study. Rà bộ bài cho thấy bốn nguyên nhân: các bài thị giác dạy dựng mới màu, chữ, lưới trong khi luật khoá các thứ đó; 21 bài UX và thị giác chỉ 1 đến 3 KB hướng dẫn chung; sáu bài có lệnh "chào rồi chờ"; 17 bài trỏ tới bài không có.

| Thay đổi | Chi tiết |
|---|---|
| Gỡ 21 bài chép từ Owl-Listener/designer-skills | Danh sách và cách lấy lại ở `ai/playbook/SOURCES.md` |
| Thêm `site-design` | Chọn dạng trình bày theo loại nội dung, nguyên liệu cố định, chỗ được tự do, cách vẽ sơ đồ và mô phỏng, danh sách soát thứ tự nhìn, bố cục, màu, chữ |
| Thêm `site-copy` | Giọng văn, cách giữ EN và VI cùng số dòng, độ dài cho từng loại chữ, nhãn và trạng thái |
| Thêm `case-study-writing` | Mỗi tab trả lời câu hỏi gì, điền trường nào, bằng chứng nào được viết |
| `ux-from-brief` tự đủ | Các khuôn bài toán, người dùng, luồng, bố cục, trạng thái nằm ngay trong bài, không còn gọi mười bài khác |
| Bỏ mục "Initial Response" khỏi sáu bài chuyển động | Ghi ở SOURCES.md, mục "Thay đổi so với bản gốc" |
| Nới luật thị giác trong `AGENTS.md` | Màu, chữ, icon, biến vẫn cố định. Khối và trang mới được tự do về bố cục, tỉ lệ, cách dùng chữ làm điểm nhấn, sơ đồ; không nhân thêm thẻ giống nhau, nhãn in hoa, số thứ tự ra chỗ mới |

Đã xác nhận Claude Code nạp được bài mới qua liên kết `.claude/skills`.

### 2026-12-03 · Bộ luật và skill không còn phụ thuộc Claude

Mục tiêu: công cụ AI nào cũng làm tiếp được theo cùng bộ luật khi đổi công cụ.

| Thay đổi | Chi tiết |
|---|---|
| `CLAUDE.md` đổi thành `AGENTS.md` | `AGENTS.md` là tên file mà nhiều công cụ AI tự đọc. `CLAUDE.md` còn một dòng `@AGENTS.md` để Claude Code nạp cùng nội dung |
| `.claude/skills/` chuyển thành `ai/playbook/` | Bộ skill mang tên chung "Design Playbook". 30 bài (lúc đó) giữ nguyên nội dung và tên file `SKILL.md`. `.claude/skills` là liên kết tới `ai/playbook` để Claude Code vẫn tự nạp |
| Thêm mục lục `ai/PLAYBOOK.md` | Một file cho mọi công cụ AI: cách dùng, ba bảng việc nào đọc bài nào (UX, thị giác, chuyển động), lưu ý khi đọc bài chép từ repo ngoài, cách thêm bài mới |
| Bộ kiểm tra | `tools/check.mjs` đọc bài ở `ai/playbook`, báo lỗi nếu một bài chưa có trong mục lục, một link trong mục lục trỏ sai, hoặc liên kết và dòng trỏ của Claude bị hỏng |

Các mục cũ hơn bên dưới nhắc `CLAUDE.md` và `.claude/skills/`: đó là tên ở thời điểm ấy.

### 2026-12-03 · Gộp vào `main` và gom nguồn dự án về một file

- Chủ portfolio quyết định: link Figma được ghi thẳng trong `docs/PROJECT-SOURCES.md`, vì chỉ tài khoản Figma của chủ portfolio mở được. Bỏ file `PROJECT-SOURCES.local.md` và dòng tương ứng trong `.gitignore`.
- Gộp nhánh `case-study-areas` vào `main` cùng toàn bộ thay đổi ngày 2026-12-03 bên dưới.
- Xoá ba nhánh đã nằm trọn trong `main`: `case-study-areas`, `motion-ux-skills-cleanup` (cả trên GitHub) và `restructure` (chỉ có ở máy). Repo chỉ còn nhánh `main`.
- Sáu ảnh chụp prototype cũ (`device-detail`, `plan-preview`, `sign-states`, bản EN và VI) rời khỏi `assets/images/western-harbour/`; trang dùng mô phỏng tương tác thay cho ảnh. Bản sao nằm ở `_archive/omcs-ui-screenshots/`.

### 2026-12-03 · Rà cấu trúc, thêm bộ kiểm tra và quy trình thêm dự án

Mục tiêu: thêm dự án mới mà không phải đọc lại mã, và chặn các lỗi hay gặp trước khi lên trang.

| Thay đổi | File | Lý do |
|---|---|---|
| Thêm bộ kiểm tra cấu trúc | `tools/check.mjs` (mới) | Bắt trường thiếu, bản dịch thiếu, tham chiếu sai, khoá giao diện lệch giữa EN và VI, biến CSS chưa định nghĩa, mã màu viết trực tiếp, skill chưa ghi nguồn |
| Thêm hướng dẫn thêm dự án | `docs/ADDING-A-PROJECT.md` (mới) | Bảy bước, khung dữ liệu, cách thêm sơ đồ riêng, bảng lỗi hay gặp |
| Thêm mục "Mỗi thứ sửa ở một nơi" | `CLAUDE.md` | Nội dung, nhãn, cách dựng và giá trị thị giác mỗi thứ có đúng một file; không thêm file mới khi chưa bàn |
| Thêm luật cho nhiều phiên AI cùng sửa | `CLAUDE.md` | Chỉ commit file do phiên mình sửa, không `git add -A` (xem "Sự cố" bên dưới) |
| Trang không còn hỏng khi dự án thiếu mảng | `assets/js/portfolio.js` | `contributions`, `deliverables`, `disciplines` thiếu thì hiện trống thay vì lỗi script |
| Bỏ bốn khoá giao diện không còn dùng | `assets/js/i18n.js` | `case.context`, `case.myRole`, `case.deliverablesTitle`, `case.deliverablesLead` (ở cả EN và VI) |
| Bỏ hai class không có luật CSS | `assets/js/portfolio.js` | `case-decisions`, `case-content` |
| Sửa mô tả trường đã lệch với trang | `docs/DATA-MODEL.md`, `README.md` | Số mục cũ (02 Đóng góp…) đổi theo khung năm tab |
| Không deploy thư mục công cụ | `.vercelignore` | Thêm `tools` |

Kết quả rà soát:

- `node tools/check.mjs`: không lỗi; sáu cảnh báo, đều là ô giữ chỗ của ba dự án chưa có mô phỏng và bối cảnh công khai.
- CSS: 191 class, không class nào thừa; không biến nào dùng mà chưa định nghĩa; không mã màu viết trực tiếp trong `portfolio.css`.
- Quyết định giữ nguyên: dữ liệu vẫn nằm trong một file `portfolio-data.js`. Tách mỗi dự án một file sẽ buộc khai thêm thẻ `<script>` ở cả sáu trang cho mỗi dự án, tức thêm chỗ để sai.
- Giới hạn còn lại: sáu sơ đồ SVG đều vẽ cho dự án đường hầm; mỗi dự án chỉ một mảng mô phỏng được dùng lớp bản đồ (bộ kiểm tra chặn trường hợp này).

### 2026-12-03 · Khung case study năm tab cho mọi dự án

| Thay đổi | File |
|---|---|
| Mọi case study có đúng năm tab: Yêu cầu, Bài toán UX, Cách tiếp cận, Giải pháp, Kết quả (chủ portfolio chốt tên) | `portfolio.js`, `i18n.js` |
| Trang Yunex OMCS từ bảy mục gộp về năm tab; nội dung cũ giữ nguyên, đổi chỗ | `portfolio.js` |
| Thêm trường `business` và `ux` (đoạn dẫn và ba dòng có nhãn cố định) cho cả bốn dự án, thay trường `challenge` | `portfolio-data.js` |
| Thêm danh mục "Prototype bao quát những gì" (sáu thẻ, mỗi thẻ mở một mảng mô phỏng) và mảng "Bố cục" cho Yunex OMCS | `portfolio-data.js`, `portfolio.js`, `portfolio.css` |
| Ghi khung vào quy trình | `CLAUDE.md`, `docs/CONTENT-GUIDE.md`, `docs/DATA-MODEL.md`, `ai/playbook/ux-from-brief/SKILL.md` |

Cần chủ portfolio duyệt: nội dung `business` và `ux` của bốn dự án được viết mới từ `docs/CV.md` và nguồn công khai; cách diễn đạt bài toán là suy luận, chưa được xác nhận. Giao diện trong danh mục prototype dựng từ mô tả các file workshop, chưa đối chiếu với Figma.

### 2026-12-03 · Skill thiết kế thị giác

Thêm 11 skill: `frontend-design`, `visual-hierarchy`, `layout-grid`, `color-system`, `typography-scale`, `illustration-style`, `icon-system` và bốn skill `critique-*`. Thêm mục "Thiết kế thị giác" vào `CLAUDE.md` để các skill này không thay màu, font, lưới và icon đang có.

### 2026-12-03 · Case study Yunex OMCS mở rộng (nhánh `case-study-areas`, commit `10a447f`, `447ffdd`)

- Bối cảnh công khai của dự án (bốn số liệu, các bên tham gia, hai nguồn Yunex Traffic).
- Mục mô phỏng với các mảng: màn hình lớn, bảng biển, bản đồ hệ thống theo lớp, sự cố, toàn hệ thống. Mọi sơ đồ gắn nhãn "Minh hoạ".
- Ba dự án còn lại có cùng các mục, để trống chờ nội dung.
- Thống nhất tên gọi "Yunex OMCS".
- Từ một phiên làm việc khác, cùng commit: ảnh bìa, quyết định thiết kế, quy trình bốn bước, ba thành phần UI tương tác, `docs/PROJECT-SOURCES.md`.

Ghi chú: commit `10a447f` dùng `git add -A` nên gộp cả thay đổi của một phiên làm việc khác. Từ đó `CLAUDE.md` có luật chỉ commit file do phiên mình sửa.

### 2026-12-03 · Chuyển động, skill UX và luật phân xử (`main`, commit `5d2d142` đến `2ed9c83`)

- Thêm skill chuyển động (LottieFiles, Emil Kowalski) và skill UX (Owl-Listener), cùng skill `ux-from-brief` viết riêng.
- Thêm chuyển động cho site chỉ bằng `transform` và `opacity`; bộ giá trị ở mục "15. Chuyển động" của `portfolio.css`.
- Cân độ dài bản EN và VI để đổi ngôn ngữ không để lại khoảng trống.
- Bỏ lớp token không dùng; viết `CLAUDE.md` với thứ tự ưu tiên giữa lời người dùng, tài liệu, mã và skill.

### 2026-11-30 · Viết lại câu chữ (`6af7b08`, `a589222`)

Bỏ đại từ trong toàn bộ câu chữ, viết lại bản tiếng Việt cho tự nhiên.

### 2026-11-27 · Định vị quanh AI trong quy trình triển khai (`39a67c6`)

Site được định vị lại quanh việc áp dụng AI xuyên suốt quy trình. Thêm `docs/DAVID-AI-SDLC.md` làm ghi chú tham khảo (bản chép từ tài liệu của OneMount, không phải tác phẩm của chủ repo).

### 2026-11-26 · Dựng lại repo quanh portfolio (`ef8942a` đến `67acc52`)

- Gỡ bộ `prototype-kit/` (570 file) khỏi repo; chi tiết và cách lấy lại ở `docs/ARCHIVE.md`.
- Gộp chín bản CV thành `docs/CV.md`.
- Thống nhất style về một hệ thống; thêm nút đổi ngôn ngữ EN/VI và cơ chế giữ chỗ để bố cục không xê dịch.

### 2026-11-23 · Khởi tạo (`2911121` đến `1657c2e`)

Commit `1657c2e` là bản đầy đủ trước khi dọn repo.

## 3. Việc còn mở

| Việc | Ghi chú |
|---|---|
| Điền mô phỏng và bối cảnh công khai cho ba dự án | Đang hiện ô "Phần này đang được viết" |
| Đối chiếu Yunex OMCS với Figma | Cần ảnh xuất từ Figma đặt trong `_archive/` |
| Duyệt nội dung `business` và `ux` | Bốn dự án |
| Chín câu lệch một dòng giữa EN và VI trên desktop | Tám ở Yunex OMCS, một ở BeeTrade; nhiều câu khác lệch trên mobile |
| Favicon | Chưa có |
