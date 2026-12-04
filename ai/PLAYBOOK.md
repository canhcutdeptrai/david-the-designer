# Design Playbook

Bộ hướng dẫn làm việc của dự án, dùng chung cho mọi công cụ AI (Claude Code, Codex, Cursor, Gemini CLI, Copilot…) và cho người. Đây là file duy nhất cần mở để biết có những bài hướng dẫn nào và khi nào dùng bài nào.

## Cách dùng

1. Đọc [AGENTS.md](../AGENTS.md) trước: đó là luật của dự án và thắng mọi bài hướng dẫn ở đây.
2. Tìm việc sắp làm trong các bảng bên dưới.
3. Mở file ở cột "Bài hướng dẫn" và đọc trọn file đó, kể cả các file phụ ghi ở cột "File kèm theo".
4. Làm theo bài hướng dẫn. Chỗ nào bài hướng dẫn nói khác [AGENTS.md](../AGENTS.md) thì theo AGENTS.md.

Mỗi bài là một thư mục trong `ai/playbook/`, file chính tên `SKILL.md`. Tên file giữ nguyên vì hai lý do: Claude Code tự nạp các file tên này (qua liên kết `.claude/skills`), và bài chép từ repo ngoài được cập nhật bằng cách chép đè. Với công cụ khác, `SKILL.md` chỉ là một file Markdown thường.

Phần đầu mỗi file, giữa hai dòng `---`, có `name` và `description` bằng tiếng Anh. 

Bộ có 15 bài. Bốn bài đầu viết riêng cho dự án, bằng tiếng Việt, và là nơi nên đọc trước; mười một bài còn lại chép từ repo ngoài, bằng tiếng Anh.

## 1. Bài riêng của dự án

| Việc | Bài hướng dẫn |
|---|---|
| Dựng UX khi đầu vào chưa đủ: gom dữ kiện, bù phần thiếu bằng giả định có ghi nhãn, rồi dựng bài toán, người dùng, luồng, bố cục, trạng thái | [ux-from-brief](playbook/ux-from-brief/SKILL.md) |
| Viết hoặc làm lại một case study theo khung năm tab; đưa prototype lên web | [case-study-writing](playbook/case-study-writing/SKILL.md) |
| Viết, sửa, dịch chữ hiện ra trang: giọng văn, độ dài để EN và VI khớp số dòng, nhãn nút, trạng thái rỗng | [site-copy](playbook/site-copy/SKILL.md) |
| Thiết kế hoặc soát phần nhìn: chọn dạng trình bày theo loại nội dung, nguyên liệu cố định, chỗ được tự do, sơ đồ và mô phỏng, danh sách soát | [site-design](playbook/site-design/SKILL.md) |

Một việc chạm nhiều mảng thì đọc theo thứ tự: nội dung (`case-study-writing`, `site-copy`), rồi phần nhìn (`site-design`), rồi chuyển động.

## 2. Định hướng thẩm mỹ

| Việc | Bài hướng dẫn | File kèm theo |
|---|---|---|
| Định hướng thẩm mỹ cho khối hoặc trang mới, tránh vẻ rập khuôn | [frontend-design](playbook/frontend-design/SKILL.md) | `LICENSE.txt` |

Bài này gợi ý chọn bảng màu và typeface riêng: bỏ qua hai phần đó, vì site đã cố định màu và chữ. Áp dụng phần còn lại theo mục "Thiết kế thị giác" của [AGENTS.md](../AGENTS.md).

## 3. Soát chất lượng

Dùng sau khi đã làm xong theo bài riêng của dự án. Ba bài này không biết luật của site; khi chúng nói khác `site-copy`, `site-design` hoặc [AGENTS.md](../AGENTS.md) thì bên kia thắng.

| Việc | Bài hướng dẫn | File kèm theo |
|---|---|---|
| Soát kỹ thuật giao diện: accessibility, focus, vùng chạm, ảnh, hiệu năng | [web-interface-guidelines](playbook/web-interface-guidelines/SKILL.md) | `GUIDELINES.md` |
| Biên tập bản tiếng Anh theo bảy lượt soát | [copy-editing](playbook/copy-editing/SKILL.md) | Thư mục `references/` |
| Gỡ các mẫu câu chữ nghe như máy viết khỏi bản tiếng Anh | [humanizer](playbook/humanizer/SKILL.md) | |

## 4. Chuyển động

Con số (thời lượng, đường cong, khoảng trễ) luôn lấy từ bảng "Chuyển động" của [AGENTS.md](../AGENTS.md), không lấy từ các bài này.

| Việc | Bài hướng dẫn | File kèm theo |
|---|---|---|
| Chọn cá tính, cảm xúc, cách kể chuyện của chuyển động | [motion-design](playbook/motion-design/SKILL.md) | Thư mục `director/`, `patterns/`, `reference/` |
| Tìm chỗ nên có chuyển động (chỉ đề xuất, không sửa mã) | [find-animation-opportunities](playbook/find-animation-opportunities/SKILL.md) | |
| Viết một chuyển động từ đầu | [animate](playbook/animate/SKILL.md) | `RECIPES.md` |
| Phối nhiều phần tử cùng chuyển động | [choreograph](playbook/choreograph/SKILL.md) | `RECIPES.md` |
| Soát mã chuyển động | [review-animations](playbook/review-animations/SKILL.md) | `STANDARDS.md` |
| Rà toàn bộ chuyển động, lập kế hoạch sửa | [improve-animations](playbook/improve-animations/SKILL.md) | `AUDIT.md`, `PLAN-TEMPLATE.md` |
| Xử lý chuyển động bị giật | [animation-performance](playbook/animation-performance/SKILL.md) | |

## Lưu ý khi đọc bài chép từ repo ngoài

Mười một bài ở mục 2, 3 và 4 được chép từ repo công khai (nguồn, commit, giấy phép: [SOURCES.md](playbook/SOURCES.md)). Vì giữ gần nguyên bản nên:

- Bài nhắc tới React, Motion, GSAP, Tailwind, Lottie hay thư viện khác: lấy nguyên tắc, viết lại bằng CSS và JS thuần.
- Bài nhắc tới một bài không có trong danh sách trên: bỏ qua lời nhắc đó.
- Bài viết theo cách gọi của Claude Code ("skill", "invoke"): hiểu là "bài hướng dẫn" và "đọc file tương ứng".

## Thêm hoặc cập nhật một bài

1. Đặt thư mục bài vào `ai/playbook/<tên>/`, file chính tên `SKILL.md`, dòng `name:` trùng tên thư mục.
2. Thêm một dòng vào bảng phù hợp ở file này và một dòng vào [SOURCES.md](playbook/SOURCES.md).
3. Nếu bài nói khác luật của dự án, ghi cách phân xử vào [AGENTS.md](../AGENTS.md).
4. Chạy `node tools/check.mjs`: script báo lỗi khi một bài chưa có trong file này hoặc một link ở đây trỏ sai.
