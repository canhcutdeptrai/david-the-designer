---
name: site-design
description: Thiết kế và soát phần nhìn cho site portfolio này — chọn dạng trình bày theo loại nội dung, dựng bằng biến và mẫu sẵn có, vẽ sơ đồ và mô phỏng tương tác, rồi soát thứ tự nhìn, bố cục, màu và chữ. Dùng khi thêm hoặc làm lại một khối, một trang, một sơ đồ, hoặc khi được bảo "làm cho đẹp hơn", "soát giao diện", "thiết kế khối này". Thay cho các bài chung về màu, chữ, lưới, icon, minh hoạ và critique.
---

# Thiết kế giao diện cho site này

Bài riêng của dự án. Nó trả lời một câu: trên site này, thế nào là một khối giao diện tốt, và làm ra nó bằng gì. Định hướng thẩm mỹ chung đọc ở `../frontend-design/SKILL.md`; bài này nói phần cụ thể của site. Luật của dự án ở `AGENTS.md` thắng cả hai.

## Người xem và việc của trang

Giả định đang dùng, chưa có số liệu kiểm chứng: người xem là nhà tuyển dụng hoặc khách hàng tiềm năng, đọc lướt, thường mở một case study rồi quyết định có đọc tiếp không. Vì vậy:

- Mỗi khối phải nói được ý chính trong tiêu đề và câu đầu. Phần còn lại là bằng chứng.
- Cái đáng nhớ của một case study là **giao diện xem được ngay trên trang**: sơ đồ, mô phỏng bấm được. Chữ mô tả đứng sau.
- Trang phải đọc được ở 390px bằng một tay.

## Quy trình

1. **Có nội dung thật trước.** Không thiết kế bằng chữ giả. Chưa có nội dung thì viết theo `../site-copy/SKILL.md`, hoặc để ô giữ chỗ có sẵn (`.case-empty`).
2. **Chọn một ý chính cho mỗi khối.** Viết ra thành một câu. Thứ gì không phục vụ câu đó thì bỏ hoặc hạ xuống cuối.
3. **Chọn dạng trình bày theo loại nội dung**, dùng bảng bên dưới. Không mặc định là "một hàng thẻ".
4. **Dựng bằng nguyên liệu của site** (mục "Nguyên liệu cố định"), ưu tiên mẫu đã có.
5. **Soát** theo danh sách ở cuối bài, trên ảnh chụp thật ở 1280px và 390px, cả EN và VI.

## Loại nội dung quyết định dạng trình bày

| Nội dung là | Trình bày bằng | Mẫu đã có trên site |
|---|---|---|
| Một trình tự có thứ tự thật | Dòng thời gian đánh số | `.scenario-steps`, `.case-process-list` |
| Hai thứ cần so với nhau | Hai cột cạnh nhau, cùng cấu trúc | `.scenario-facts` của bước so sánh phương án |
| Số liệu có nguồn | Con số lớn, nhãn nhỏ bên dưới, có dòng nguồn | `.case-stats`, `.case-sources` |
| Ai làm gì | Bảng hai cột tên và vai trò | `.case-parties` |
| Ba hoặc bốn ý ngang hàng, mỗi ý một câu | Lưới có nhãn, không viền từng ô | `.case-problem-grid`, `.case-decision-grid` |
| Một hệ thống, quan hệ giữa các phần | Sơ đồ SVG | Nhóm hàm `visual*` trong `portfolio.js` |
| Thứ có nhiều trạng thái | Mô phỏng bấm được, đổi trạng thái tại chỗ | `.case-element-demo`, `.scenario-walkthrough` |
| Nhiều mảng cùng cấp, mỗi mảng có nội dung riêng | Hàng chip chọn, một bảng hiện mỗi lần | `.scenario-tabs` và `.scenario-panel` |
| Danh sách việc đã làm | Danh sách gạch đầu dòng trong một thẻ | `.content-card ul` |
| Ghi chú về phạm vi, bảo mật | Hộp ghi chú có vạch màu bên trái | `.note-box` |
| Nhãn phân loại ngắn | Tag | `.p-tag` |

Số thứ tự (01, 02…) chỉ dùng khi nội dung thật sự là một trình tự. Năm tab của case study là trình tự nên được đánh số; một nhóm thẻ ngang hàng thì không.

## Nguyên liệu cố định

Các thứ sau không đổi khi người dùng chưa yêu cầu:

- **Màu:** biến của `assets/css/theme.css`. Vai trò: `--primary` cho hành động và điểm nhấn; `--success`, `--warning`, `--destructive` chỉ cho trạng thái; thang `--neutral-50` tới `--neutral-950` cho nền, viền, chữ. Trong `portfolio.css` dùng các tên ngắn `--p-ink` (tiêu đề), `--p-body` (đoạn văn), `--p-meta` (chữ phụ), `--p-line`, `--p-line-strong` (viền).
- **Chữ:** Geist (`--font-sans`) cho mọi thứ, Geist Mono (`--font-mono`) cho nhãn kỹ thuật và số. Không thêm họ chữ.
- **Hình khối:** bo góc `--radius-sm` tới `--radius-xl`, `--radius-full` cho chip; bóng `--shadow-*`.
- **Khoảng cách:** `--p-gutter`, `--p-section`, `--p-card-pad`, `--p-gap`; khoảng nhỏ hơn dùng bội số của 4px.
- **Mốc co giãn:** 1080px, 860px, 560px. Chiều rộng nội dung tối đa `--p-max`.
- **Icon:** Material Icons Outlined, viết tên icon trong `<span class="material-icons-outlined">`.
- **Chuyển động:** bảng "Chuyển động" ở `AGENTS.md`.

Không viết mã màu trực tiếp, không tạo bộ biến thứ hai. `node tools/check.mjs` báo khi vi phạm.

## Chỗ được tự do

Với khối hoặc trang mới, những thứ sau là lựa chọn thiết kế, không phải thứ phải giống cái cũ:

- Bố cục và tỉ lệ: bất đối xứng, khối tràn hết chiều rộng, một cột hẹp cho chữ cạnh một hình lớn.
- Chữ làm điểm nhấn: cỡ, độ đậm, khoảng cách chữ trong hai họ sẵn có. Một tiêu đề rất lớn hoặc một con số rất lớn là hợp lệ.
- Mật độ: khối này thoáng, khối kia dày, miễn có lý do.
- Sơ đồ, minh hoạ, mô phỏng tương tác vẽ bằng SVG và HTML.
- Cách chia khối: không phải nội dung nào cũng nằm trong thẻ bo góc có viền.

Mỗi trang chỉ nên có **một** chỗ nổi bật. Các khối quanh nó giữ yên tĩnh.

## Dấu hiệu rập khuôn cần tránh ở khối mới

- Cắt mọi nội dung thành các thẻ giống hệt nhau xếp lưới.
- Đặt một nhãn in hoa chữ mono phía trên mọi tiêu đề.
- Đánh số thứ không phải trình tự.
- Thêm icon trang trí cho mỗi gạch đầu dòng.
- Tô nền chuyển màu hoặc thêm bóng để "cho có".
- Lặp lại cùng một câu ở tiêu đề, đoạn dẫn và thẻ bên dưới.

Các chỗ site đang dùng nhãn in hoa và số mục (`.section-kicker`, năm tab của case study) giữ nguyên; đừng nhân thêm ra chỗ mới.

## Sơ đồ và mô phỏng

Đây là phần làm case study đáng xem, nên đầu tư ở đây trước.

- Vẽ bằng SVG viết thẳng trong `portfolio.js`, qua `mmSvg()`; khung rộng 700, cao mặc định 236.
- Tô bằng các class `.mm-*` trong `portfolio.css`. Cần class mới thì chỉ dùng biến của `theme.css`.
- Chữ trong sơ đồ lấy từ khoá `case.vis.*` của `i18n.js`, có cả EN và VI. Ký hiệu trung tính (Z1, N, S, số) viết thẳng.
- Màu mang nghĩa: xanh dương là thiết bị và phần đang chọn, cam là cần chú ý, đỏ là đóng hoặc lỗi, xám là nền. Trạng thái phải khác nhau cả về hình, không chỉ về màu.
- Mỗi sơ đồ có `alt` mô tả điều nó cho thấy.
- Trên màn hình hẹp, sơ đồ giữ chiều rộng tối thiểu 560px và cuộn ngang bên trong khung (`.scenario-scroll`); trang không được cuộn ngang.
- Dữ liệu trong sơ đồ là giả định: gắn nhãn "Minh hoạ" và có dòng chú thích nói rõ. Không vẽ lại màn hình thật của khách hàng.
- Tương tác đổi trạng thái tại chỗ bằng thuộc tính `hidden` và `aria-pressed`, xử lý trong `handleClick` của `portfolio.js`. Không thêm thư viện.

## Soát trước khi giao

Chụp ảnh trang ở 1280px và 390px, cả hai ngôn ngữ, rồi soát từng dòng. Mỗi dòng trả lời được "đạt" hoặc "chưa", kèm chỗ cụ thể.

**Thứ tự nhìn**

- Nheo mắt nhìn ảnh chụp: thứ nổi nhất có phải ý chính của khối không.
- Mỗi màn hình có đúng một hành động chính (nút `primary`).
- Tiêu đề, đoạn dẫn, nội dung, chữ phụ phân biệt được bằng cỡ và độ đậm; không quá bốn cấp trong một khối.

**Bố cục**

- Các mép thẳng hàng theo lưới; không có phần tử lệch vài pixel.
- Khoảng cách giữa các nhóm lớn hơn khoảng cách bên trong nhóm.
- Dòng chữ không dài quá khoảng 75 ký tự.
- Ở 390px: một cột, không cuộn ngang, vùng bấm cao ít nhất 38px.

**Màu**

- Chữ trên nền đạt tương phản 4,5:1 (chữ lớn 3:1).
- Màu trạng thái chỉ dùng cho trạng thái; `--primary` không dùng để trang trí.
- Không có mã màu viết trực tiếp.

**Chữ**

- Cỡ chữ lấy từ các cỡ đang dùng trong `portfolio.css`; không thêm cỡ lẻ.
- Bản EN và VI xuống cùng số dòng trên desktop.
- Không có dòng mồ côi một từ ở tiêu đề.

**Kỹ thuật**

- `node tools/check.mjs` không báo lỗi.
- Không lỗi console; không phần tử nào kẹt ở trạng thái ẩn.
- Dùng được bằng bàn phím, thấy rõ vòng focus; bật "giảm chuyển động" thì không còn dịch chuyển.
- Soát kỹ thuật đầy đủ (accessibility, focus, vùng chạm, ảnh, hiệu năng): `../web-interface-guidelines/SKILL.md`.
