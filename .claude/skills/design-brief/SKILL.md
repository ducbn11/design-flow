---
name: design-brief
description: Use ONLY when the user types /design-brief, or explicitly asks in their message for a design brief or this skill ("viết brief", "dùng design-brief"), or when another design-* skill the user started hands off to it. Do NOT use on your own initiative for ordinary design, Figma, or UI requests that do not ask for it.
---

# Design Brief

Chốt vấn đề trước khi chốt giao diện. Kết quả là một brief ngắn được designer duyệt, dùng làm chuẩn để critique và handoff sau này.

**Chốt chặn: chưa có brief được duyệt thì chưa làm hi-fi.** Phác thảo và wireframe thô thì được, vì đó cũng là cách suy nghĩ.

## Chọn mức

| Loại việc | Cách làm |
|---|---|
| Chỉnh nhỏ: icon, spacing, copy, màu | Không cần brief. Nói rõ là bỏ qua, làm luôn |
| Tính năng hoặc màn hình mới | Chạy đủ các bước dưới |
| Sản phẩm mới, redesign lớn | Chạy đủ, thêm kế hoạch research và usability test trước hi-fi |

## Các bước

1. **Đọc những gì đã có.** Tài liệu, link Figma, ảnh, brief cũ trong `docs/design/`. Không hỏi lại điều đã có câu trả lời.
2. **Hỏi từng câu một.** Mỗi tin nhắn một câu, kèm 2-4 lựa chọn khi có thể. Ưu tiên câu mà đáp án làm thay đổi thiết kế:
   - Ai dùng, trong hoàn cảnh nào?
   - Họ đang vướng gì? Biết điều đó từ đâu?
   - Thành công đo bằng gì?
   - Ràng buộc: nền tảng, kỹ thuật, thời hạn? Sản phẩm đã có file Figma chưa? Bỏ qua câu này nếu designer đã gửi link hoặc `docs/design/ui-context.md` đã duyệt. Không xin màn mẫu, bước nền UI sẽ tự đọc file.
   - Điều gì nằm ngoài phạm vi?
3. **Dừng hỏi khi đủ viết brief.** Thường là 3-6 câu. Designer không biết thì ghi vào "Giả định cần kiểm chứng", không tự bịa câu trả lời.
4. **Viết brief** theo mẫu dưới, lưu tại `docs/design/<ten-tinh-nang>/brief.md`.
5. **Xin duyệt.** Nêu các giả định rủi ro nhất và hỏi designer duyệt hay sửa. Đổi `Trạng thái` thành `Đã duyệt` chỉ sau khi designer đồng ý.
6. **Chuyển bước.** Sau khi duyệt: sản phẩm đã có UI mà chưa có `ui-context.md` được duyệt thì đề nghị làm bước nền UI ([ui-foundation.md](../design-flow/ui-foundation.md), Nhánh A). Còn lại thì đề nghị chạy `design-explore`.

## Mẫu brief

Giữ đủ mọi mục. Chưa có thông tin thì ghi `Chưa rõ`.

```markdown
# Brief: <tên tính năng>

Trạng thái: Nháp | Đã duyệt (<ngày>)
Figma: <link>

## Vấn đề
<Ai gặp gì, khi nào, hậu quả ra sao. Không mô tả giải pháp.>

## Bằng chứng
<Data, phỏng vấn, ticket hỗ trợ. Không có thì ghi rõ là giả định.>

## Mục tiêu và cách đo
- <mục tiêu>: đo bằng <chỉ số>, hiện tại <x>, mong muốn <y>

## Phạm vi
- Làm:
- Không làm:

## Ràng buộc
<Nền tảng, breakpoint, kỹ thuật, thời hạn>
- UI hiện có: <đã có, link file Figma | chưa có, link app tham khảo>

## Luồng chính
1. <bước>

## Luồng phụ và lỗi
- <tình huống>: <người dùng thấy gì, làm gì tiếp>

## Màn hình và state
| Màn hình | Default | Empty | Loading | Error | Khác |
|---|---|---|---|---|---|
| <tên> | cần | cần / không, vì <lý do> | | | |

## Kịch bản kiểm chứng
- Nhiệm vụ giao cho người dùng: <...>
- Đạt khi: <hành vi quan sát được>

## Giả định cần kiểm chứng
- <giả định>: sai thì ảnh hưởng <gì>, kiểm bằng <cách nào>
```

Bảng "Màn hình và state" và "Kịch bản kiểm chứng" là đầu vào của `design-handoff-check`, nên hãy điền cụ thể.

## Ví dụ mục Vấn đề

- Chưa đạt: "Cần thêm bộ lọc cho trang đơn hàng." Đây là giải pháp.
- Đạt: "Nhân viên kho phải cuộn qua hàng trăm đơn để tìm đơn cần giao trong ngày, nên hay bỏ sót đơn gấp vào buổi sáng."

## Khi designer muốn bỏ qua brief

Đề nghị bản rút gọn gồm Vấn đề, Phạm vi, Màn hình và state. Nếu họ vẫn muốn bỏ qua thì làm theo họ, và nêu một rủi ro lớn nhất trong một câu.
