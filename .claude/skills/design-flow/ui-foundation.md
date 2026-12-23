# Nền UI

Đảm bảo có căn cứ về giao diện trước khi vẽ hi-fi. Kết quả là `docs/design/ui-context.md`, một file dùng chung cho mọi tính năng.

**Chốt chặn: `ui-context.md` chưa `Đã duyệt` thì chưa vẽ hi-fi.**

## Chọn nhánh

1. `docs/design/ui-context.md` đã duyệt và đúng sản phẩm đang làm: đọc lại, nói một câu là đang theo nó, làm tiếp. Không khảo sát lại.
2. Designer đã gửi link Figma: **tự đọc file trước, không hỏi xin màn mẫu.** Làm phần "Tự đọc file Figma".
   - File có màn hình hoặc design system: làm **Nhánh A**, trước `design-explore`, để wireframe theo đúng khung điều hướng và pattern sẵn có.
   - File trống: nói rõ là file trống, rồi hỏi như bước 3.
3. Chưa có link nào: hỏi một câu "Sản phẩm này đã có file Figma chưa? Có thì gửi tôi link file, chưa thì ta chọn phong cách mới."
   - Có link: quay lại bước 2.
   - Chưa có: làm **Nhánh B**, sau khi chốt hướng trong `design-explore`, vì cần một màn thật để thử phong cách.

Màn mẫu là **tùy chọn**. Designer gửi thì ưu tiên màn đó. Không gửi thì tự chọn, không dừng lại để xin.

## Tự đọc file Figma

REQUIRED: load `figma-use`, gọi `create_session`.

| Link nhận được | Cách làm |
|---|---|
| File: `figma.com/design/<key>/...` | Đọc cả file |
| File có `node-id` | Đọc cả file, coi node đó là màn mẫu được ưu tiên |
| Nhiều file | Đọc từng file, ghi rõ file nào là design system, file nào là màn hình |
| Project hoặc team: `figma.com/files/...` | Công cụ Figma không liệt kê được file trong project. Nói rõ điều này và xin link các file cần đọc: file design system và file màn hình chính |

1. **Khảo sát.** Chạy [survey.js](survey.js) qua `use_figma`. Kết quả liệt kê mọi page; chạy lại với `PAGE_ID` khác cho các page có màn hình hoặc component. Bỏ qua page có tên kiểu "Archive", "Old", "Draft", "Nháp", "Cũ", trừ khi file chỉ có chúng.
2. **Xác định design system** theo thứ tự: component và biến trong file; thư viện mà màn hình **thật sự dùng** (`fromLibrary: true` trong `componentsUsed`); file design system được gửi kèm. Thư viện chỉ xuất hiện trong `get_libraries` mà không màn nào dùng, ví dụ Material hay iOS có sẵn theo mặc định, thì không tính.
3. **Tự chọn 3-5 màn mẫu.** Ưu tiên: màn designer gửi, màn cùng loại với màn sắp làm (danh sách, form, chi tiết), màn chính của sản phẩm, màn dùng nhiều component. Lấy cùng nền tảng và cỡ màn.
4. **Chụp các màn đã chọn** bằng `get_screenshot`. File nhiều màn thì chụp thêm một ảnh tổng quan để xem màn đã chọn có đại diện không.
5. **Báo ngắn gọn** đã đọc gì: số page, số màn, design system lấy từ đâu, màn nào được chọn làm mẫu và vì sao. Rồi làm tiếp luôn. Designer đổi màn mẫu khi duyệt `ui-context.md`.

Không mở được file thì báo lỗi cụ thể: thiếu quyền, hết lượt gọi, hay sai link. Đọc được một phần thì ghi rõ phần nào chưa đọc. Không đoán nội dung chưa đọc.

## Nhánh A: đã có UI

Đã đọc file ở phần trên thì đi tiếp:

1. **Đọc sâu design system.** Lấy tên thật và key hoặc node ID của component, biến, style cần cho tính năng. Dùng `search_design_system` cho thư viện, `use_figma` chỉ đọc cho phần nằm trong file.
2. **Đọc cấu trúc các màn mẫu** bằng `get_metadata`: khung, lề, khoảng cách, cách dùng component.
3. **Rút quy tắc từ thứ nhìn thấy,** kèm màn làm bằng chứng. Các màn mẫu mâu thuẫn nhau, hoặc màn mẫu khác design system, thì nêu ra khi xin duyệt, kèm bên bạn đề xuất theo và lý do. File có màn hình nhưng không có design system thì rút quy tắc từ màn hình, ghi rõ là suy ra.
4. **Viết `ui-context.md`** theo mẫu dưới, xin duyệt.
5. **So nhu cầu với thư viện.** Lập bảng mọi phần UI mà tính năng cần:

| Cần | Có sẵn | Đề xuất |
|---|---|---|
| Nút chính | `Button/Primary` | Dùng luôn |
| Thẻ đơn hàng | Không có | Ghép từ `Card` và `Badge` / thêm biến thể / tạo mới |

**Thiếu component thì hỏi, rồi mới vẽ.** Gộp mọi phần thiếu vào một tin nhắn, mỗi phần kèm đề xuất và lý do. Đang vẽ mới phát hiện thiếu thì dừng phần đó, vẽ tiếp phần khác, và hỏi. Quy tắc này áp dụng cả với token: thiếu màu hoặc cỡ chữ thì hỏi, không gõ giá trị riêng. Câu trả lời được ghi vào mục "Component đã duyệt thêm".

## Nhánh B: chưa có UI

1. **Xin app tham khảo.** Hỏi 2-3 app hoặc ảnh designer thích, và thích điểm gì ở mỗi cái. Designer chưa có thì đề xuất vài app cùng ngành hoặc cùng loại người dùng, kèm lý do, để họ chọn.
2. **Phân tích tham khảo.** Xem ảnh hoặc trang thật, không mô tả từ trí nhớ. Không xem được thì xin ảnh chụp. Ghi điều sẽ học: bố cục, mật độ, chữ, màu, hình khối, hình ảnh. Học nguyên tắc, không chép logo, hình ảnh hay nguyên màn hình.
3. **Đặt tên 2-3 phong cách.** Mỗi phong cách trả lời khác nhau ở ít nhất ba trong các điểm: mật độ, kiểu chữ, cách dùng màu, hình khối, hình ảnh và minh họa. Chỉ đổi màu nhấn thì vẫn là một phong cách.
4. **Dựng cùng một màn theo từng phong cách** trong Figma. REQUIRED: load `figma-use` và `figma-generate-design`. Chọn màn chính của hướng đã chốt, cùng nội dung, cùng kích thước, đặt cạnh nhau trong section `Thử phong cách`. Dựng tới mức hi-fi thật: có icon, hình ảnh hoặc minh họa nếu phong cách cần, để so được cảm giác.
5. **Tự soát trước khi đưa xem** theo nhóm "Thẩm mỹ" trong `design-critique`. Sửa chỗ còn sơ sài.
6. **Trình bày và khuyên chọn một.** Mỗi phong cách nêu: hợp với ai, được gì, mất gì, học từ app nào.
7. **Designer chốt.** Có thể ghép, nhưng phải nói rõ lấy phần nào từ đâu. Chưa chốt thì chưa dựng màn khác.
8. **Biến phong cách đã chốt thành nền:** tạo biến, kiểu chữ và component cơ bản bằng `figma-generate-library`, rồi viết `ui-context.md` với màn đã chốt làm màn mẫu.

Môi trường dùng khắt khe, ví dụ ngoài trời hay đeo găng, là ràng buộc cho mọi phong cách. Nó không phải lý do để làm giao diện sơ sài.

## Khi vẽ hi-fi

- Mở `ui-context.md` và ảnh màn mẫu trước khi vẽ màn đầu tiên.
- Dựng một màn chính trước, đặt cạnh màn mẫu, tự so theo nhóm "Đồng bộ" trong `design-critique`, đưa designer xem. Được duyệt mới dựng các màn còn lại.
- Có quy tắc mới được designer chốt thì cập nhật `ui-context.md`.

## Mẫu ui-context.md

Chỉ ghi điều đã thấy hoặc designer đã chốt. Chưa có thì ghi `Chưa rõ`.

```markdown
# UI context: <tên sản phẩm>

Trạng thái: Nháp | Đã duyệt (<ngày>)
Nguồn: Đã có UI | Phong cách mới được chốt
Design system: <link, tên thư viện>

## Màn mẫu
| Màn | Link | Học gì từ màn này |
|---|---|---|

## Cảm giác chung
<2-3 câu: giao diện này trông thế nào, và không được trông thế nào>

## Quy tắc
| Phần | Quy tắc | Thấy ở |
|---|---|---|
| Khung và điều hướng | | <màn mẫu> |
| Lưới, lề, khoảng cách | | |
| Chữ | <style thật, cấp nào dùng cho gì> | |
| Màu | <biến thật, vai trò của từng màu> | |
| Bo góc, viền, bóng | | |
| Icon, hình ảnh, minh họa | | |
| Danh sách, thẻ, form | | |
| Thông báo, trống, lỗi, tải | | |
| Giọng văn | | |

## Component hay dùng
| Component | Key hoặc node ID | Dùng khi |
|---|---|---|

## Component đã duyệt thêm
| Component | Cách làm | Tính năng | Ngày duyệt |
|---|---|---|---|

## Không làm
- <điều phá vỡ phong cách>

## App tham khảo
- <tên, link hoặc ảnh>: học <điều gì>
```
