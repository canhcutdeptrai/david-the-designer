---
name: case-study-writing
description: Viết hoặc làm lại một case study cho site portfolio này theo khung năm tab cố định (Yêu cầu, Bài toán UX, Cách tiếp cận, Giải pháp, Kết quả) — mỗi tab trả lời câu hỏi gì, điền trường dữ liệu nào, lấy bằng chứng từ đâu, và phần nào được dựng lại bằng dữ liệu giả định. Dùng khi thêm dự án mới, khi được bảo "viết case study", "làm lại case study", "đưa prototype lên web". Thay cho bài chung về case study.
---

# Viết case study cho site này

Bài riêng của dự án. Khung năm tab đã được chủ portfolio chốt; không thêm, bớt hay đổi tên tab. Các bước kỹ thuật để thêm dự án và khung dữ liệu để chép nằm ở `docs/ADDING-A-PROJECT.md`; bài này nói cách viết nội dung.

## Thứ tự làm

1. **Gom nguồn.** Đọc phần của dự án trong `docs/CV.md`, các link trong `docs/PROJECT-SOURCES.md`, và mọi thứ người dùng đưa trong phiên. Ghi mỗi dữ kiện kèm nguồn.
2. **Viết tab 01 và 02 trước.** Nếu chưa nói rõ được yêu cầu kinh doanh và bài toán UX, chưa nên viết giải pháp.
3. **Liệt kê giao diện cần cho người đọc thấy** (tab 04), rồi quyết định mỗi thứ là sơ đồ, mô phỏng bấm được, hay chỉ cần chữ.
4. **Viết tab 03 và 05.**
5. **Soát** theo danh sách cuối bài và chạy `node tools/check.mjs`.

Câu chữ theo `../site-copy/SKILL.md`. Phần nhìn theo `../site-design/SKILL.md`.

## Năm tab

### 01 Yêu cầu (`business`)

Trả lời: doanh nghiệp cần gì, vì sao, trong ràng buộc nào.

| Trường | Viết gì |
|---|---|
| `text` | Hai câu. Câu một: tình huống của doanh nghiệp. Câu hai: điều phải có được |
| `context` | Ai, sản phẩm gì, ở giai đoạn nào |
| `goal` | Kết quả kinh doanh cần đạt, nói bằng lời của doanh nghiệp |
| `constraint` | Thứ giới hạn lời giải: tiêu chuẩn, kỹ thuật, thời gian, nguồn lực |
| `facts`, `parties`, `sources` | Chỉ khi có nguồn công khai. Mỗi dòng trong `facts` phải tìm được trong `sources` |

Tránh: kể tính năng ở đây; viết mục tiêu của người thiết kế thay cho mục tiêu của doanh nghiệp.

### 02 Bài toán UX (`ux`)

Trả lời: ai dùng, họ cần làm gì, điều gì cản trở.

| Trường | Viết gì |
|---|---|
| `text` | Hai câu. Câu một: người dùng trong một tình huống cụ thể. Câu hai: giao diện phải làm được gì cho họ |
| `users` | Vai trò và bối cảnh dùng, không phải nhân khẩu học |
| `task` | Chuỗi việc họ phải làm, bằng động từ |
| `friction` | Cái làm việc đó khó: mật độ thông tin, mất ngữ cảnh, bước thủ công |

Khi chưa có nghiên cứu người dùng, viết từ vai trò và nghiệp vụ đã biết, không dựng persona có tên tuổi và không trích lời người dùng.

### 03 Cách tiếp cận (`contributions`, `process`)

Trả lời: vai trò cá nhân là gì và đã đi những bước nào.

- `contributions`: ba đến sáu dòng, mỗi dòng bắt đầu bằng động từ, nói phần việc của cá nhân, tách khỏi phần của đội.
- `process` (tuỳ chọn): ba đến năm bước. Mỗi bước có tên, một câu mô tả, và `artifact` là thứ bước đó tạo ra.

### 04 Giải pháp (`designDecisions`, `elements`, `scenario`)

Trả lời: quyết định thiết kế nào quan trọng, và giao diện trông ra sao. Người đọc phải hiểu dự án mà không cần mở prototype gốc.

- `designDecisions`: mỗi quyết định gồm tên ngắn và hai câu, câu sau nói vì sao.
- `scenario.inventory`: danh mục những gì prototype bao quát, gom theo chủ đề, mỗi dòng trỏ tới một mảng mô phỏng.
- `scenario.cases`: mỗi mảng là một phần của giao diện, có tên trên chip, tiêu đề, một đoạn hai câu, ba gạch đầu dòng, và sơ đồ nếu vẽ được.
- Mảng nào chưa có sơ đồ thì để chữ; chưa có mảng nào thì để `cases` rỗng và trang hiện ô giữ chỗ.

Dựng lại giao diện, không sao chép: bố cục giản lược, dữ liệu giả định, có nhãn "Minh hoạ" và `caption` nói rõ. Không đưa ảnh chụp màn hình thật, tên thiết bị thật, cấu hình hay dữ liệu vận hành của khách hàng.

### 05 Kết quả (`outcomes`, `deliverables`, `disclosure`)

Trả lời: công việc mang lại gì, đã bàn giao gì, phần nào đã lược.

- `outcomes`: ba dòng, định tính, mỗi dòng nói một thay đổi mà công việc tạo ra.
- `deliverables`: tên các sản phẩm bàn giao, hai đến bốn từ mỗi tên.
- `disclosure`: một hoặc hai câu về phần đã lược hoặc dựng lại.

Chưa có kết quả đo được thì không viết con số. Không viết "tăng", "giảm", "cải thiện X%" khi không có nguồn.

## Bằng chứng

| Loại nội dung | Được viết khi |
|---|---|
| Sự kiện về dự án (quy mô, các bên, mốc thời gian) | Có nguồn công khai, ghi trong `sources` |
| Vai trò và việc đã làm | Có trong `docs/CV.md` hoặc người dùng xác nhận |
| Cách diễn đạt bài toán | Suy từ nguồn; ghi trong báo cáo cho người dùng là phần cần duyệt |
| Sơ đồ, mô phỏng, dữ liệu trong đó | Luôn là minh hoạ, có nhãn |
| Số liệu kết quả, trích dẫn, tên người, tên khách hàng chưa công khai | Không viết |

Thiếu thông tin thì để trống và báo người dùng cần gì, không lấp bằng suy đoán.

## Soát trước khi giao

- Đọc riêng tab 01 và 02: người ngoài ngành có hiểu doanh nghiệp cần gì và người dùng vướng ở đâu không.
- Mỗi quyết định ở tab 04 gắn được với một dòng ở tab 01 hoặc 02.
- Vai trò cá nhân tách khỏi đóng góp của đội.
- Mọi hình minh hoạ có nhãn và `caption`; mọi số liệu có nguồn.
- `node tools/check.mjs` không báo lỗi; trang xem ổn ở 1280px và 390px, cả EN và VI.
- Ghi một dòng vào `docs/CV-SOURCE-MAP.md` và một mục vào `docs/CHANGELOG.md`.
