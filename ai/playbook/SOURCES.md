# Nguồn của các bài trong Design Playbook

Mục lục và cách dùng: [PLAYBOOK.md](../PLAYBOOK.md). Mỗi bài (skill) là một thư mục ngay dưới `ai/playbook/`, đọc được bằng mọi công cụ AI. `.claude/skills` là liên kết
tới thư mục này để Claude Code tự nạp (Claude Code chỉ tìm skill ở một cấp, nên không
gom vào thư mục con). Luật phân xử khi các skill mâu thuẫn nhau nằm ở [AGENTS.md](../../AGENTS.md).

## Viết riêng cho dự án

| Bài | Việc |
| --- | --- |
| `ux-from-brief` | Dựng UX từ thông tin cho trước, bù phần thiếu bằng giả định có ghi nhãn |
| `case-study-writing` | Viết case study theo khung năm tab |
| `site-copy` | Câu chữ hai ngôn ngữ của site |
| `site-design` | Thiết kế và soát phần nhìn của site |

## Chép từ repo ngoài

Chép ngày 2026-12-03; ba bài soát chất lượng chép ngày 2026-12-04. Cập nhật: chép đè thư mục skill tương ứng từ repo gốc
rồi sửa cột Commit. Nếu có sửa tay một skill, ghi ở mục "Thay đổi so với bản gốc" bên dưới.

| Nhóm | Skill | Repo | Commit | Giấy phép |
| --- | --- | --- | --- | --- |
| Định hướng chuyển động | `motion-design` | https://github.com/lottiefiles/motion-design-skill (`skills/motion-design`) | d77a9fc | MIT, `LICENSE-lottiefiles-motion-design` |
| Viết và soát chuyển động | `find-animation-opportunities`, `animate`, `choreograph`, `review-animations`, `improve-animations`, `animation-performance` | https://github.com/emilkowalski/skills (`skills/<tên>`) | f2a50de | MIT, `LICENSE-emilkowalski-skills` |
| Định hướng thẩm mỹ | `frontend-design` | https://github.com/anthropics/skills (`skills/frontend-design`) | 6e83444 | Apache 2.0, `frontend-design/LICENSE.txt` |
| Soát kỹ thuật giao diện | `web-interface-guidelines` (`GUIDELINES.md` là file `command.md` của repo; `SKILL.md` là phần viết riêng) | https://github.com/vercel-labs/web-interface-guidelines | 434b7f9 | MIT, `LICENSE-vercel-web-interface-guidelines` |
| Biên tập tiếng Anh | `copy-editing` (`SKILL.md` và `references/`; không chép `evals/`) | https://github.com/coreyhaines31/marketingskills (`skills/copy-editing`) | 68882ca | MIT, `LICENSE-coreyhaines31-marketingskills` |
| Gỡ giọng máy viết | `humanizer` (chỉ `SKILL.md`) | https://github.com/blader/humanizer | a32f244 | MIT, `LICENSE-blader-humanizer` |

## Thay đổi so với bản gốc

| Bài | Thay đổi | Lý do |
| --- | --- | --- |
| `animate`, `animation-performance`, `choreograph`, `find-animation-opportunities`, `improve-animations`, `review-animations` | Bỏ mục "Initial Response" (chỉ trả một câu chào rồi chờ) | Công cụ AI chỉ đọc bài sẽ dừng lại thay vì làm việc. Khi chép đè bản mới từ repo gốc, bỏ lại mục này |

## Đã gỡ khỏi bộ

Ngày 2026-12-03 gỡ 21 bài chép từ https://github.com/Owl-Listener/designer-skills (commit `42241ae`): `design-brief`, `information-architecture`, `user-persona`, `journey-map`, `jobs-to-be-done`, `user-flow-diagram`, `wireframe-spec`, `heuristic-evaluation`, `state-machine`, `ux-writing`, `case-study`, `visual-hierarchy`, `color-system`, `typography-scale`, `layout-grid`, `illustration-style`, `icon-system`, `critique-visual-hierarchy`, `critique-composition`, `critique-color`, `critique-typography`.

Lý do: mỗi bài chỉ 1 đến 3 KB hướng dẫn chung, nhiều bài dạy dựng mới màu, chữ, lưới, icon trong khi site đã cố định các thứ đó, và 17 bài trỏ tới bài không có trong bộ. Phần cần dùng đã được viết lại cụ thể cho site trong bốn bài riêng. Lấy lại bản cũ: `git show 8cf0b91:ai/playbook/<tên>/SKILL.md`.
