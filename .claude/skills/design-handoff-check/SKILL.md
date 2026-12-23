---
name: design-handoff-check
description: Use ONLY when the user types /design-handoff-check, or explicitly asks in their message for this skill or a handoff check ("chạy handoff check", "soát bàn giao"), or when another design-* skill the user started hands off to it. Do NOT use on your own initiative for ordinary design, Figma, or UI requests that do not ask for it.
---

# Design Handoff Check

Chỉ nói "sẵn sàng bàn giao" khi có bằng chứng cho từng mục. Mục chưa kiểm được thì ghi là chưa kiểm, không tính là đạt.

**Skill này chỉ đọc.** Không sửa file Figma. Chỉ sửa khi designer yêu cầu sau khi xem báo cáo.

## Các bước

1. **Lấy đầu vào.** Cần link Figma tới frame hoặc section cụ thể. Tìm brief tại `docs/design/<ten-tinh-nang>/brief.md`. Không có brief thì vẫn soát, nhưng ghi "không có brief để đối chiếu". Nếu có `critique.md`, mục Chặn nào chưa xử lý thì đưa vào phần Chặn của báo cáo.
2. **Mở phiên Figma.** REQUIRED: load skill `figma-use` trước mọi lệnh `use_figma`. Gọi `create_session`, rồi dùng `sessionId` cho các lệnh sau.
3. **Liệt kê màn hình** bằng `get_metadata`. Đối chiếu với bảng "Màn hình và state" trong brief.
4. **Chạy script soát.** Đọc [audit.js](audit.js), thay `__NODE_ID__` bằng node ID (đổi `-` thành `:`), chạy qua `use_figma`. Chạy từng màn hình nếu file lớn.
5. **Nhìn bằng mắt.** Chụp từng màn hình bằng `get_screenshot`, soát các mục script không thấy được.
6. **Viết báo cáo** theo mẫu dưới.

Không truy cập được Figma thì xin ảnh chụp, chỉ soát phần nhìn được, và đánh dấu các mục còn lại là "Chưa kiểm".

## Checklist

| Nhóm | Cần đạt | Nguồn |
|---|---|---|
| Luồng | Đủ màn hình và nhánh lỗi trong brief, không có ngõ cụt | Metadata, brief |
| State màn hình | Default, empty, loading, error, success khi áp dụng | Metadata, ảnh |
| State component | Hover, focus, pressed, disabled, error cho phần tương tác | Metadata, ảnh |
| Token | Màu, chữ, spacing gắn variable hoặc style | Script |
| Component | Dùng instance từ thư viện, không detach | Script |
| Cấu trúc | Auto layout, tên layer có nghĩa | Script |
| Contrast | Chữ thường 4.5:1, chữ lớn 3:1 (WCAG AA) | Script, ảnh |
| Vùng chạm | Mobile nên đạt 44×44, tối thiểu 24×24 (WCAG 2.2 AA) | Script |
| Responsive | Đủ breakpoint trong brief, rõ cách co giãn | Metadata, ảnh |
| Nội dung | Copy thật, chịu được text dài, số lớn, dấu tiếng Việt | Ảnh |
| Ghi chú cho dev | Hành vi, animation, validation, dữ liệu mà hình không thể hiện | Metadata, hỏi designer |

## Đọc kết quả script

Script đưa ra **nghi vấn**, không phải kết luận. Xem lại từng nhóm trước khi báo lỗi:

- `contrast`: nền tính theo frame cha gần nhất, nên sai khi nền là layer nằm cạnh. Xác nhận bằng ảnh.
- `contrastUnknown`: nền là ảnh, gradient hoặc trong suốt. Soát bằng ảnh.
- `smallTarget`: đoán phần tương tác qua tên layer và prototype. Bỏ qua phần không bấm được.
- `noAutoLayout`: hợp lý với minh họa, icon, lớp phủ.
- Script bỏ qua token và cấu trúc bên trong instance, vì phần đó thuộc component gốc.
- `counts` là tổng số thật. `samples` chỉ có tối đa 15 mục mỗi nhóm.

## Mức độ

- **Chặn:** dev không thể làm đúng hoặc người dùng bị kẹt. Ví dụ: thiếu state lỗi của form, chữ chính không đạt contrast.
- **Nên sửa:** làm được nhưng tốn công hoặc lệch hệ thống. Ví dụ: màu hardcode, component bị detach.
- **Gợi ý:** cải thiện nhỏ. Ví dụ: tên layer mặc định.

## Mẫu báo cáo

Lưu tại `docs/design/<ten-tinh-nang>/handoff-check.md`, tóm tắt kết luận trong chat.

```markdown
# Handoff check: <tên>

Ngày: <ngày>
Phạm vi: <link, danh sách màn hình đã soát>
Kết luận: Sẵn sàng | Chưa sẵn sàng (<n> lỗi chặn) | Chưa đủ bằng chứng (<mục chưa kiểm>)

## Chặn
- [ ] <màn hình / layer, node ID>: <vấn đề>. Sửa: <cách sửa>

## Nên sửa
- [ ] ...

## Gợi ý
- [ ] ...

## Kết quả từng nhóm
| Nhóm | Kết quả | Bằng chứng |
|---|---|---|
| Luồng | Đạt / Chưa đạt / Chưa kiểm / Không áp dụng | <số liệu, ảnh, node ID> |

## Câu hỏi cho designer
- <điều cần designer quyết>
```

Quy tắc kết luận:
- Còn lỗi chặn: `Chưa sẵn sàng`.
- Không có lỗi chặn, nhưng Luồng, State hoặc Contrast là "Chưa kiểm": `Chưa đủ bằng chứng`.
- Còn lại: `Sẵn sàng`, kèm danh sách nên sửa nếu có.

Designer sửa xong thì chạy lại các mục bị lỗi trên file hiện tại rồi mới đổi kết luận.
