---
name: design-flow
description: Use ONLY when the user types /design-flow, or explicitly asks in their message for the design flow or design process ("dùng design-flow", "chạy quy trình thiết kế", "làm theo quy trình"), or when another design-* skill the user started hands off to it. Do NOT use on your own initiative for ordinary design, Figma, or UI requests that do not ask for it.
---

# Design Flow

Xác định cỡ việc và bước hiện tại, rồi chuyển sang đúng skill. Skill này chỉ điều phối, không tự làm thay các bước.

## 1. Xác định cỡ việc

| Cỡ | Dấu hiệu | Các bước |
|---|---|---|
| Nhỏ | Không đổi luồng, không thêm màn hình hay state | Làm luôn → tự soát phần vừa sửa |
| Vừa | Màn hình hoặc tính năng mới, đổi luồng hiện có | brief → explore → nền UI → hi-fi → critique → handoff-check |
| Lớn | Sản phẩm mới, redesign nhiều luồng | research → brief → explore → usability test wireframe → nền UI → hi-fi → critique → handoff-check |

Nói cỡ đã chọn và lý do trong một câu để designer có thể sửa. Phân vân giữa hai cỡ thì hỏi một câu: "Việc này có đổi cách người dùng đi qua luồng không?"

Sản phẩm đã có UI thì làm bước nền UI trước explore. Designer gửi link Figma là đủ: tự đọc các màn và design system trong file, không yêu cầu gửi màn mẫu.

Việc lớn thì tách thành từng luồng, mỗi luồng một thư mục riêng trong `docs/design/`.

## 2. Xác định bước hiện tại

Xem `docs/design/<ten-tinh-nang>/`, lấy dòng đầu tiên khớp:

| Tình trạng | Bước tiếp theo |
|---|---|
| Chưa có `brief.md`, hoặc brief còn `Nháp` | `design-brief` |
| `docs/design/ui-context.md` chưa duyệt, và sản phẩm đã có UI hoặc chưa hỏi | Nền UI, Nhánh A: đọc [ui-foundation.md](ui-foundation.md) |
| Chưa có `explore.md`, hoặc chưa ghi hướng đã chốt | `design-explore` |
| Đã chốt hướng, `ui-context.md` chưa duyệt, sản phẩm chưa có UI | Nền UI, Nhánh B: đọc [ui-foundation.md](ui-foundation.md) |
| Đã chốt hướng, `ui-context.md` đã duyệt, chưa có hi-fi | Làm hi-fi trong Figma |
| Có hi-fi, chưa có `critique.md`, hoặc còn mục Chặn chưa xử lý | `design-critique` |
| Critique không còn mục Chặn, `handoff-check.md` chưa có hoặc chưa `Sẵn sàng` | `design-handoff-check` |
| Handoff check `Sẵn sàng` | Bàn giao |

Thiết kế có sẵn từ trước mà không có tài liệu: hỏi designer cần góp ý hay cần bàn giao, rồi vào thẳng `design-critique` hoặc `design-handoff-check`. Không bắt viết bù brief.

## 3. Chuyển bước

- Bắt đầu mỗi lượt bằng một dòng: `Việc: <tên> · Cỡ: <cỡ> · Bước: <bước>`.
- Gọi skill của bước đó và làm theo nó.
- Xong một bước thì dừng để designer duyệt, không tự chạy tiếp cả chuỗi.
- Phát hiện vấn đề nằm ở bước trước thì quay lại. Ví dụ: critique cho thấy hiểu sai người dùng thì sửa brief trước, không vá giao diện.

## Làm hi-fi

**REQUIRED: đọc [ui-foundation.md](ui-foundation.md) và `docs/design/ui-context.md` trước khi vẽ.** Thiếu component hoặc token thì hỏi designer, không tự tạo.

Designer tự vẽ thì chờ link Figma. Designer nhờ Claude vẽ thì REQUIRED: load `figma-use` và `figma-generate-design`; dựng component dùng lại thì dùng `figma-generate-library`.

## Khi designer muốn bỏ bước

Làm theo họ. Nêu một rủi ro cụ thể trong một câu và ghi bước đã bỏ vào tài liệu của bước tiếp theo.
