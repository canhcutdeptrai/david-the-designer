# Nguồn của các bài trong Design Playbook

Mục lục và cách dùng: [PLAYBOOK.md](../PLAYBOOK.md). Mỗi bài (skill) là một thư mục ngay dưới `ai/playbook/`, đọc được bằng mọi công cụ AI. `.claude/skills` là liên kết
tới thư mục này để Claude Code tự nạp (Claude Code chỉ tìm skill ở một cấp, nên không
gom vào thư mục con). Luật phân xử khi các skill mâu thuẫn nhau nằm ở [AGENTS.md](../../AGENTS.md).

## Viết riêng cho dự án

| Skill | Việc |
| --- | --- |
| `ux-from-brief` | Điều phối: dựng UX từ thông tin cho trước, bù phần thiếu bằng giả định có ghi nhãn |

## Chép từ repo ngoài

Chép nguyên bản ngày 2026-12-03, chưa sửa nội dung. Cập nhật: chép đè thư mục skill tương ứng từ repo gốc
rồi sửa cột Commit. Nếu có sửa tay một skill, ghi ở mục "Thay đổi so với bản gốc" bên dưới.

| Nhóm | Skill | Repo | Commit | Giấy phép |
| --- | --- | --- | --- | --- |
| Định hướng chuyển động | `motion-design` | https://github.com/lottiefiles/motion-design-skill (`skills/motion-design`) | d77a9fc | MIT, `LICENSE-lottiefiles-motion-design` |
| Viết và soát chuyển động | `find-animation-opportunities`, `animate`, `choreograph`, `review-animations`, `improve-animations`, `animation-performance` | https://github.com/emilkowalski/skills (`skills/<tên>`) | f2a50de | MIT, `LICENSE-emilkowalski-skills` |
| UX | `design-brief`, `information-architecture` (từ `ux-strategy/skills/`); `user-persona`, `journey-map`, `jobs-to-be-done` (từ `design-research/skills/`); `user-flow-diagram`, `wireframe-spec`, `heuristic-evaluation` (từ `prototyping-testing/skills/`); `state-machine` (từ `interaction-design/skills/`); `ux-writing`, `case-study` (từ `designer-toolkit/skills/`) | https://github.com/Owl-Listener/designer-skills | 42241ae | MIT, `LICENSE-owl-listener-designer-skills` |
| Thiết kế thị giác | `visual-hierarchy`, `color-system`, `typography-scale`, `layout-grid`, `illustration-style` (từ `ui-design/skills/`); `icon-system` (từ `design-systems/skills/`); `critique-visual-hierarchy`, `critique-composition`, `critique-color`, `critique-typography` (từ `visual-critique/skills/`) | https://github.com/Owl-Listener/designer-skills | 42241ae | MIT, `LICENSE-owl-listener-designer-skills` |
| Định hướng thẩm mỹ | `frontend-design` | https://github.com/anthropics/skills (`skills/frontend-design`) | 6e83444 | Apache 2.0, `frontend-design/LICENSE.txt` |

## Thay đổi so với bản gốc

Chưa có.
