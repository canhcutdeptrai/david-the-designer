# david-the-designer

Portfolio tĩnh của Van The Duy: HTML/CSS/JS thuần, không build step, không thư viện, không CDN.
Cấu trúc file và cách sửa nội dung: [README.md](README.md). File này chỉ ghi luật phân xử khi các
nguồn chỉ dẫn mâu thuẫn nhau.

## Thứ tự ưu tiên

Khi hai nguồn nói khác nhau, nguồn đứng trên thắng:

1. Lời người dùng trong phiên làm việc.
2. File này.
3. Tài liệu dự án: `README.md`, `docs/CONTENT-GUIDE.md`, `docs/DATA-MODEL.md`.
4. Mã đang chạy: biến trong `assets/css/theme.css`, biến `--p-*` và các class trong `assets/css/portfolio.css`.
5. Skill viết riêng cho dự án: `ux-from-brief`.
6. Skill chép từ repo ngoài (danh sách ở `.claude/skills/SOURCES.md`).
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
| Tìm chỗ nên có chuyển động | `find-animation-opportunities` |
| Viết một chuyển động | `animate`; nhiều phần tử cùng chạy thì `choreograph` |
| Soát, lập kế hoạch sửa chuyển động | `review-animations`, `improve-animations` |
| Chuyển động bị giật | `animation-performance` |
| Định hướng cảm xúc của chuyển động | `motion-design` |

## Cách đọc skill chép từ repo ngoài

Các skill này được giữ nguyên bản để cập nhật bằng cách chép đè. Vì vậy:

- Skill nhắc tới một skill không có trong `.claude/skills/` (ví dụ `pick-ui-library`,
  `remove-animations`, `north-star-vision`, `navigation-patterns`, `presentation-deck`) thì bỏ qua
  lời nhắc đó, không tự cài thêm.
- Mục "Initial Response" trong các skill của Emil (chỉ trả một câu chào rồi chờ) không áp dụng.
  Vào việc ngay.
- `motion-design` gợi ý kết nối Creator MCP để xuất file: chỉ nêu khi người dùng yêu cầu file
  MP4, GIF hay Lottie.
- `user-persona`, `journey-map`, `jobs-to-be-done` giả định có dữ liệu nghiên cứu. Khi chưa có,
  kết quả phải ghi rõ là giả thuyết, theo `ux-from-brief`.
- Sửa nội dung một skill chép ngoài thì ghi lại ở `.claude/skills/SOURCES.md`, nếu không lần cập
  nhật sau sẽ ghi đè mất.

## Skill của plugin

- Nhóm `om-pd:*` viết cho sản phẩm 1HUB (token `--utui-*`, thư mục `ds/`, `screens/`). Không áp dụng
  luật của nhóm này cho repo portfolio, trừ khi người dùng gọi đích danh.
- `ui-ux-pro-max:*` chỉ dùng để tham khảo bảng màu, font, phong cách. Giá trị thật vẫn lấy từ `theme.css`.
- Trùng tên việc (ví dụ câu chữ giao diện): dùng skill trong `.claude/skills/` của repo này.

## Kiểm tra trước khi báo xong

- `python3 -m http.server 4173` rồi mở từng trang ở cả EN và VI, cỡ 1280px và 390px.
- Sửa CSS hoặc JS xong: không lỗi console, không cuộn ngang, không phần tử nào kẹt ở trạng thái ẩn.
- Sửa câu chữ: hai bản xuống cùng số dòng trên desktop.
