# Project thiết kế UI/UX

Công việc ở đây chủ yếu diễn ra trong Figma, không phải viết code. Trả lời bằng tiếng Việt.

## Quy trình

### Khi nào dùng các skill design-*

**Không tự động dùng.** Chỉ dùng `design-flow`, `design-brief`, `design-explore`, `design-critique`, `design-handoff-check` khi:
- designer gõ lệnh `/`, ví dụ `/design-flow`; hoặc
- designer yêu cầu rõ trong tin nhắn, ví dụ "dùng design-flow", "chạy quy trình thiết kế", "viết brief", "critique màn này"; hoặc
- quy trình đang chạy do designer đã bắt đầu, và họ trả lời, duyệt hoặc bảo làm tiếp.

Yêu cầu thiết kế khác, ví dụ "vẽ giúp tôi màn đăng nhập", thì làm trực tiếp theo yêu cầu, không chạy quy trình và không áp dụng các chốt chặn dưới đây. Nếu có `docs/design/ui-context.md` thì vẫn đọc và làm theo trước khi vẽ.

### Các bước khi chạy quy trình

| Bước | Skill | Chốt chặn |
|---|---|---|
| Làm rõ vấn đề | `design-brief` | Chưa có brief được duyệt thì chưa làm hi-fi |
| Tìm hướng | `design-explore` | Chưa chốt hướng thì chưa làm hi-fi |
| Nền UI | `design-flow`, theo `ui-foundation.md` | `ui-context.md` chưa duyệt thì chưa làm hi-fi. Thiếu component thì hỏi |
| Góp ý | `design-critique` | Còn mục Chặn thì chưa handoff |
| Bàn giao | `design-handoff-check` | Chưa qua thì chưa nói "xong" |

- Designer yêu cầu đích danh một bước thì vào thẳng bước đó.
- Chỉnh nhỏ (icon, spacing, copy, màu): làm luôn, không cần quy trình.
- Thao tác trong Figma: theo các skill `figma-*`.

## Ưu tiên so với Superpowers

- Với việc thiết kế, không dùng `brainstorming`, `verification-before-completion`, `writing-plans`, `test-driven-development`, `using-git-worktrees`, `requesting-code-review`, kể cả khi không chạy skill design-* nào.
- Nếu designer yêu cầu viết code thì Superpowers áp dụng bình thường.

## Tài liệu

Mỗi tính năng có một thư mục `docs/design/<ten-tinh-nang>/` chứa `brief.md`, `explore.md`, `critique.md` và `handoff-check.md`.

`docs/design/ui-context.md` là quy tắc giao diện chung cho mọi tính năng.
