# Design Playbook

Bộ hướng dẫn làm việc của dự án, dùng chung cho mọi công cụ AI (Claude Code, Codex, Cursor, Gemini CLI, Copilot…) và cho người. Đây là file duy nhất cần mở để biết có những bài hướng dẫn nào và khi nào dùng bài nào.

## Cách dùng

1. Đọc [AGENTS.md](../AGENTS.md) trước: đó là luật của dự án và thắng mọi bài hướng dẫn ở đây.
2. Tìm việc sắp làm trong các bảng bên dưới.
3. Mở file ở cột "Bài hướng dẫn" và đọc trọn file đó, kể cả các file phụ ghi ở cột "File kèm theo".
4. Làm theo bài hướng dẫn. Chỗ nào bài hướng dẫn nói khác [AGENTS.md](../AGENTS.md) thì theo AGENTS.md.

Mỗi bài là một thư mục trong `ai/playbook/`, file chính tên `SKILL.md`. Tên file giữ nguyên vì hai lý do: Claude Code tự nạp các file tên này (qua liên kết `.claude/skills`), và bài chép từ repo ngoài được cập nhật bằng cách chép đè. Với công cụ khác, `SKILL.md` chỉ là một file Markdown thường.

Phần đầu mỗi file, giữa hai dòng `---`, có `name` và `description` bằng tiếng Anh. Nội dung bài là tiếng Anh, trừ `ux-from-brief`.

## 1. Hiểu bài toán và dựng UX

| Việc | Bài hướng dẫn | File kèm theo |
|---|---|---|
| Dựng UX khi đầu vào chưa đủ: tự bù phần thiếu bằng giả định có ghi nhãn, rồi gọi các bài bên dưới | [ux-from-brief](playbook/ux-from-brief/SKILL.md) | |
| Viết brief: bài toán, ràng buộc, đối tượng, tiêu chí thành công | [design-brief](playbook/design-brief/SKILL.md) | |
| Dựng persona: mục tiêu, khó chịu, hành vi của người dùng | [user-persona](playbook/user-persona/SKILL.md) | |
| Tìm động cơ thật của người dùng (việc họ "thuê" sản phẩm làm) | [jobs-to-be-done](playbook/jobs-to-be-done/SKILL.md) | |
| Vẽ hành trình từ đầu đến cuối của một persona | [journey-map](playbook/journey-map/SKILL.md) | |
| Sắp xếp nội dung, đặt nhãn, mô hình điều hướng | [information-architecture](playbook/information-architecture/SKILL.md) | |
| Vẽ luồng màn hình, điểm rẽ nhánh | [user-flow-diagram](playbook/user-flow-diagram/SKILL.md) | |
| Đặc tả wireframe: thứ tự ưu tiên nội dung, vị trí component | [wireframe-spec](playbook/wireframe-spec/SKILL.md) | |
| Liệt kê đủ trạng thái và chuyển trạng thái của một component | [state-machine](playbook/state-machine/SKILL.md) | |
| Viết câu chữ giao diện: nhãn, lỗi, trạng thái rỗng, nút | [ux-writing](playbook/ux-writing/SKILL.md) | |
| Soát UX theo heuristic của Nielsen, có mức độ nghiêm trọng | [heuristic-evaluation](playbook/heuristic-evaluation/SKILL.md) | |
| Viết case study cho portfolio | [case-study](playbook/case-study/SKILL.md) | Khung năm tab ở AGENTS.md thắng khung của bài này |

## 2. Thiết kế thị giác

Các bài này dạy cách dựng hệ thống mới. Site đã có hệ thống, nên chỉ lấy nguyên tắc; giá trị thật theo mục "Thiết kế thị giác" của [AGENTS.md](../AGENTS.md).

| Việc | Bài hướng dẫn | File kèm theo |
|---|---|---|
| Định hướng thẩm mỹ cho phần tử hoặc trang mới, tránh vẻ rập khuôn | [frontend-design](playbook/frontend-design/SKILL.md) | `LICENSE.txt` |
| Sắp thứ tự nhìn và điểm nhấn của một khối | [visual-hierarchy](playbook/visual-hierarchy/SKILL.md) | |
| Lưới, cột, lề, hành vi theo breakpoint | [layout-grid](playbook/layout-grid/SKILL.md) | |
| Hệ màu: thang tông, vai trò, độ tương phản | [color-system](playbook/color-system/SKILL.md) | |
| Thang chữ: cỡ, độ đậm, khoảng dòng | [typography-scale](playbook/typography-scale/SKILL.md) | |
| Phong cách minh hoạ và sơ đồ | [illustration-style](playbook/illustration-style/SKILL.md) | |
| Hệ icon: lưới, cỡ, nét, cách đặt tên | [icon-system](playbook/icon-system/SKILL.md) | |
| Soát thứ tự nhìn của một màn đã dựng | [critique-visual-hierarchy](playbook/critique-visual-hierarchy/SKILL.md) | |
| Soát bố cục: cân bằng, khoảng trắng, nhịp | [critique-composition](playbook/critique-composition/SKILL.md) | |
| Soát màu: tương phản, sự nhất quán, ý nghĩa | [critique-color](playbook/critique-color/SKILL.md) | |
| Soát chữ: thang cỡ, độ dễ đọc, sự nhất quán | [critique-typography](playbook/critique-typography/SKILL.md) | |

## 3. Chuyển động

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

29 trong 30 bài được chép nguyên bản từ repo công khai (nguồn, commit, giấy phép: [SOURCES.md](playbook/SOURCES.md)). Vì giữ nguyên bản nên:

- Bài nhắc tới React, Motion, GSAP, Tailwind hay thư viện khác: lấy nguyên tắc, viết lại bằng CSS và JS thuần.
- Bài nhắc tới một bài không có trong danh sách trên: bỏ qua lời nhắc đó.
- Bài viết theo cách gọi của Claude Code ("skill", "invoke", "Initial Response"): hiểu là "bài hướng dẫn" và "đọc file tương ứng"; mục "Initial Response" không áp dụng, vào việc ngay.
- Bài giả định có dữ liệu nghiên cứu (`user-persona`, `journey-map`, `jobs-to-be-done`): khi chưa có dữ liệu, kết quả phải ghi rõ là giả thuyết.

## Thêm hoặc cập nhật một bài

1. Đặt thư mục bài vào `ai/playbook/<tên>/`, file chính tên `SKILL.md`, dòng `name:` trùng tên thư mục.
2. Thêm một dòng vào bảng phù hợp ở file này và một dòng vào [SOURCES.md](playbook/SOURCES.md).
3. Nếu bài nói khác luật của dự án, ghi cách phân xử vào [AGENTS.md](../AGENTS.md).
4. Chạy `node tools/check.mjs`: script báo lỗi khi một bài chưa có trong file này hoặc một link ở đây trỏ sai.
