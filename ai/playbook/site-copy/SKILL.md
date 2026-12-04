---
name: site-copy
description: Viết và sửa câu chữ cho site portfolio này bằng hai ngôn ngữ EN và VI — giọng văn, độ dài để hai bản khớp số dòng, nhãn nút, trạng thái rỗng, và nơi đặt từng loại chữ. Dùng khi viết hoặc sửa bất kỳ chữ nào hiện ra trang, khi dịch, khi được bảo "viết lại cho tự nhiên", "rút gọn", "cân hai bản". Thay cho bài chung về UX writing.
---

# Câu chữ cho site này

Bài riêng của dự án. Mọi chữ hiện ra trang đều có hai bản, và hai bản phải dài gần bằng nhau, vì trang giữ chỗ cho cả hai để bố cục không xê dịch khi đổi ngôn ngữ.

## Giọng văn

- **Không dùng đại từ chỉ người viết.** Không "tôi", "mình", "I", "my", "we". Viết bằng động từ và kết quả: "Thiết kế luồng sự cố", "Designed the incident flow".
- **Cụ thể thay cho tính từ.** Không "đam mê", "sáng tạo", "tỉ mỉ", "passionate", "seamless". Nói đã làm gì, cho ai, ra cái gì.
- **Câu ngắn, chủ động.** Một câu một ý. Bỏ từ đệm ("nhằm mục đích", "in order to").
- **Tiếng Việt viết như người Việt nói trong nghề**, không dịch từng chữ. Giữ nguyên thuật ngữ mà người làm nghề vẫn dùng: UX, UI, prototype, dashboard, design system, wireframe, API, UAT. Dịch những từ đã có cách nói quen: "người dùng", "luồng", "yêu cầu", "bàn giao".
- **Tiếng Anh viết kiểu Anh** cho các từ có hai cách viết (colour, organise), theo phần chữ đang có.
- **Viết hoa kiểu câu**: chỉ viết hoa chữ đầu và tên riêng, kể cả trong tiêu đề và nút.
- **Không nêu số liệu, tên khách hàng, trích dẫn hay kết quả chưa có nguồn.** Kết quả mô tả định tính. Xem `docs/CONTENT-GUIDE.md`.

## Hai bản dài gần bằng nhau

Bản dài hơn hẳn sẽ để lại khoảng trống ở ngôn ngữ kia. Luật: trên desktop, hai bản xuống **cùng số dòng**.

Cách làm:

1. Viết ý trước, chưa cần đẹp.
2. Viết bản EN và bản VI độc lập từ ý đó, không dịch bản này sang bản kia.
3. Đếm ký tự. Lệch quá 15% thì sửa bản dài: bỏ từ thừa, đổi sang cách nói ngắn hơn. Đừng kéo dài bản ngắn bằng từ đệm.
4. Xem trên trang ở 1280px. Lệch dòng thì sửa tiếp.

Độ dài nên nhắm, tính theo ký tự của mỗi bản:

| Chỗ | Độ dài |
|---|---|
| Tóm tắt dự án trên thẻ (`summary`) | 130 đến 160 |
| Đoạn dẫn của một tab | Hai câu, 180 đến 230 |
| Một dòng trong Yêu cầu hoặc Bài toán UX (`context`, `goal`, `users`…) | Một câu, 80 đến 110 |
| Một gạch đầu dòng trong mô phỏng (`points`) | Tối đa 58, để nằm trên một dòng |
| Tên mảng trên chip (`name`) | Một đến ba từ |
| Tiêu đề khối (`title`) | Tối đa 60 |
| Nhãn tag, sản phẩm bàn giao | Hai đến bốn từ |
| Nhãn trong sơ đồ (`case.vis.*`) | Tối đa 22, vì ô trong sơ đồ hẹp |

`node tools/check.mjs` cảnh báo những cặp lệch nhiều; bước xem trên trang vẫn là bước quyết định.

## Nhãn và trạng thái

- **Nút nói đúng việc sẽ xảy ra**: "Xem ví dụ", "Quay lại danh sách dự án". Không "Gửi", "OK", "Xem thêm" trống nghĩa.
- **Một hành động một tên** xuyên suốt: chip ghi "Sự cố" thì tiêu đề bảng và chú thích cũng gọi là sự cố.
- **Trạng thái rỗng nói điều đang thiếu**, không xin lỗi: "Phần này đang được viết.", "Chưa có dự án nào khớp bộ lọc này."
- **Nhãn kỹ thuật ngắn và ổn định**: "Vai trò", "Thời gian", "Phạm vi chia sẻ".
- **Chú thích minh hoạ** luôn nói rõ: hình là dựng lại, dữ liệu là giả định.
- **`alt` của hình** mô tả điều hình cho thấy, không bắt đầu bằng "Hình ảnh của".

## Chữ nằm ở đâu

| Loại chữ | Bản EN | Bản VI |
|---|---|---|
| Nội dung dự án, hồ sơ, năng lực | `{ en, vi }` trong `assets/js/portfolio-data.js` | Cùng object |
| Nhãn do script sinh ra: tên tab, nhãn dòng, chữ trong sơ đồ | `ui.en` trong `assets/js/i18n.js` | `ui.vi`, cùng khoá |
| Chữ viết thẳng trong HTML | Trong file HTML, phần tử có `data-i18n="khoá"` | `vi` trong `i18n.js`, cùng khoá |

Thêm khoá vào `ui.en` thì thêm luôn vào `ui.vi`. Tên riêng dùng chung cho hai ngôn ngữ thì viết chuỗi thường, không cần `{ en, vi }`. Trong chuỗi JS, dấu `'` viết thành `\'`.

## Soát bản tiếng Anh

Hai bài chép ngoài dùng cho bản EN, sau khi đã viết xong theo các mục trên:

- `../copy-editing/SKILL.md`: quy trình biên tập bảy lượt (rõ nghĩa, giọng, cụ thể…). Bỏ qua phần chấm
  điểm theo mục tiêu bán hàng và phần về trang marketing.
- `../humanizer/SKILL.md`: các mẫu câu chữ nghe như máy viết và cách sửa.

Hai bài này không biết luật của site. Khi chúng nói khác bài này (đại từ, kiểu viết hoa, chính tả
kiểu Anh, độ dài), bài này thắng. Sửa bản EN xong thì cân lại độ dài với bản VI. Bản VI không có bài
tương ứng: đọc to và sửa theo mục "Giọng văn".

## Soát trước khi giao

- Không còn đại từ chỉ người viết, không còn tính từ khen chung chung.
- Mỗi nhận định về dự án có nguồn, hoặc nằm trong phần được ghi là minh hoạ.
- Hai bản cùng số dòng ở 1280px; không cặp nào bị `tools/check.mjs` cảnh báo lệch mà chưa xem lại.
- Đọc to bản tiếng Việt: câu nào nghe như dịch thì viết lại.
- Tên gọi nhất quán với phần còn lại của trang (ví dụ dự án đường hầm dùng "Yunex OMCS").
