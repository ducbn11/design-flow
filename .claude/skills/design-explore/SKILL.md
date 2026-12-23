---
name: design-explore
description: Use ONLY when the user types /design-explore, or explicitly asks in their message for this skill or its exploration step ("chạy design-explore", "chạy bước explore"), or when another design-* skill the user started hands off to it. Do NOT use on your own initiative for ordinary design, Figma, or UI requests that do not ask for it.
---

# Design Explore

Mở rộng rồi chốt: tạo 2-3 hướng khác nhau thật sự, so sánh theo brief, chọn một hướng trước khi làm hi-fi.

## Các bước

1. **Đọc brief** tại `docs/design/<ten-tinh-nang>/brief.md`. Chưa có thì dùng `design-brief`, hoặc xin tối thiểu ba điều: vấn đề, người dùng, ràng buộc. Có `docs/design/ui-context.md` thì đọc luôn, để các hướng dùng đúng khung điều hướng và pattern sẵn có.
2. **Tìm trục khác biệt.** Xác định quyết định quan trọng nhất của bài toán, rồi cho mỗi hướng một câu trả lời khác nhau.
3. **Phác 2-3 hướng** ở mức wireframe. Dùng nội dung gần thật, chưa bàn màu và font.
4. **So sánh** bằng bảng, tiêu chí lấy từ mục tiêu và ràng buộc trong brief.
5. **Khuyên chọn một** và nói rõ điều gì sẽ khiến bạn đổi ý.
6. **Designer chốt.** Có thể ghép các hướng, nhưng phải nói rõ lấy phần nào từ đâu.
7. **Lưu** vào `docs/design/<ten-tinh-nang>/explore.md`. Cập nhật bảng "Màn hình và state" trong brief nếu hướng đã chốt làm nó thay đổi.
8. **Chuyển bước.** Chưa có `ui-context.md` được duyệt thì làm bước nền UI ([ui-foundation.md](../design-flow/ui-foundation.md)) trước hi-fi.

## Trục khác biệt

| Trục | Ví dụ |
|---|---|
| Cấu trúc luồng | Một trang dài / nhiều bước / sửa tại chỗ |
| Điểm bắt đầu | Tìm kiếm / duyệt danh mục / gợi ý sẵn |
| Mức tự động | Người dùng tự chọn / hệ thống đề xuất / hệ thống làm, người dùng hoàn tác |
| Mật độ | Bảng nhiều dữ liệu / thẻ tóm tắt / từng mục một |
| Vị trí | Trang riêng / panel bên / modal |

**Phép thử:** nếu mô tả hai hướng bằng một câu về cách người dùng hoàn thành việc mà hai câu giống nhau, thì đó là một hướng. Thay một trong hai.

Nên có một hướng an toàn theo pattern quen thuộc, và một hướng bỏ đi giả định mà các hướng kia đều dùng.

## Cách phác

- **Mặc định:** wireframe ASCII trong chat, đủ để so cấu trúc và nhanh để bỏ.
- **Designer muốn xem trong Figma:** REQUIRED: load `figma-use` và `figma-generate-design`. Đặt các hướng cạnh nhau trên page riêng `Explore`, dùng màu xám, đặt tên `A - <ý chính>`.
- **Sơ đồ luồng:** load `figma-generate-diagram`.

Ví dụ một hướng, cho bài toán "nhân viên kho bỏ sót đơn gấp":

```
A - Hàng đợi ưu tiên: hệ thống xếp sẵn, nhân viên làm từ trên xuống
+--------------------------------+
| Hôm nay: 12 đơn cần giao       |
+--------------------------------+
| ! #1042  Trước 9:00   [Xử lý]  |
| ! #1038  Trước 9:30   [Xử lý]  |
|   #1051  Trước 14:00  [Xử lý]  |
+--------------------------------+
| Xem tất cả đơn (348)           |
+--------------------------------+
Được: không cần biết lọc, khó sót đơn gấp
Mất: phụ thuộc dữ liệu giờ giao có chính xác không
```

Hướng B có thể là bộ lọc lưu sẵn (người dùng tự kiểm soát), hướng C là thông báo chủ động khi sắp trễ (người dùng không cần mở danh sách).

## Mẫu explore.md

```markdown
# Explore: <tên>

Brief: <link>
Hướng đã chốt: <chưa chốt | A/B/C, ngày>

## Hướng A: <ý chính>
<wireframe hoặc link Figma>
- Được:
- Mất:
- Rủi ro lớn nhất:

## So sánh
| Tiêu chí từ brief | A | B | C |
|---|---|---|---|

## Lý do chốt
<Vì sao chọn, vì sao loại các hướng kia, lấy gì từ hướng bị loại>

## Cần kiểm chứng trước hi-fi
- <điều chưa chắc>: kiểm bằng <cách nào>
```
