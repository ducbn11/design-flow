# Hướng dẫn dùng bộ skill thiết kế

Bộ skill giúp Claude đi cùng bạn từ lúc nhận yêu cầu đến lúc bàn giao cho dev. Bạn quyết định, Claude hỏi, phác thảo, góp ý và soát lỗi.

## Bắt đầu nhanh

1. Mở Claude Code trong thư mục project này.
2. Gõ `/design-flow` kèm việc cần làm:

   ```
   /design-flow thiết kế màn hình lọc đơn hàng cho nhân viên kho
   ```

3. Trả lời câu hỏi của Claude và duyệt kết quả từng bước.

**Skill không tự chạy.** Claude chỉ dùng khi bạn gõ lệnh `/`, hoặc nói rõ trong tin nhắn, ví dụ "dùng design-flow" hay "critique màn này". Các yêu cầu khác, ví dụ "vẽ giúp tôi màn đăng nhập", được làm trực tiếp, không qua quy trình.

## Cần chuẩn bị

- **Kết nối Figma:** cần để Claude đọc hoặc vẽ trong file. Gõ `/mcp` để xem trạng thái kết nối.
- **Link tới đúng frame:** trong Figma, chuột phải vào frame, chọn *Copy link to selection*. Link phải có `node-id`. Bước nền UI thì chỉ cần link file.

- **Giao diện để làm theo:**
  - *Đã có sản phẩm:* link file Figma. Claude tự đọc các màn và design system trong file. Màn mẫu là tùy chọn, gửi thêm nếu bạn muốn chỉ định màn chuẩn nhất.
  - *Làm mới:* 2-3 app bạn thích, kèm điểm bạn thích ở mỗi app.

Chưa có kết nối Figma thì vẫn làm được brief và wireframe dạng chữ, còn critique thì gửi ảnh chụp.

## Chọn lệnh nào?

| Bạn đang ở tình huống | Gõ lệnh |
|---|---|
| Có việc mới, hoặc không biết bước tiếp theo | `/design-flow <việc cần làm>` |
| Yêu cầu còn mơ hồ, cần làm rõ | `/design-brief <tính năng>` |
| Có brief rồi, cần vài hướng để chọn | `/design-explore <tính năng>` |
| Muốn góp ý cho thiết kế | `/design-critique <link Figma>` |
| Nhận góp ý từ sếp hoặc khách, chưa biết xử lý sao | `/design-critique <dán góp ý>` |
| Sắp đưa file cho dev | `/design-handoff-check <link Figma>` |
| Chỉnh icon, spacing, copy, màu | Không cần lệnh, nói thẳng việc cần sửa |

## Quy trình cho một tính năng mới

```
brief  →  explore  →  nền UI  →  hi-fi trong Figma  →  critique  →  handoff check  →  dev
```

| Bước | Claude làm | Bạn làm |
|---|---|---|
| Brief | Hỏi từng câu, viết brief | Trả lời, sửa, duyệt |
| Explore | Đưa 2-3 hướng wireframe, so sánh, khuyên chọn | Chốt một hướng |
| Nền UI | Đọc UI có sẵn, hoặc dựng thử 2-3 phong cách | Duyệt quy tắc, hoặc chốt một phong cách |
| Hi-fi | Hỗ trợ vẽ nếu bạn nhờ, làm một màn trước để bạn xem | Thiết kế trong Figma |
| Critique | Đi thử luồng, so với màn mẫu, soát thẩm mỹ, đề xuất cách sửa | Chọn điều cần sửa |
| Handoff check | Soát state, token, contrast, component, responsive | Sửa lỗi, yêu cầu soát lại |

Có ba chốt chặn:
- Chưa duyệt brief, chưa chốt hướng, chưa duyệt nền UI thì chưa làm hi-fi.
- Critique còn mục **Chặn** thì chưa handoff.
- Chưa qua handoff check thì chưa nói "xong".

Bạn vẫn có thể bỏ qua một bước. Claude sẽ nêu một rủi ro rồi làm theo bạn.

### Bước nền UI

- **Sản phẩm đã có UI:** bước này chạy trước explore. Claude tự đọc file Figma bạn gửi, chọn 3-5 màn tiêu biểu làm mẫu, rồi ghi quy tắc vào `docs/design/ui-context.md`. Bạn xem và đổi màn mẫu khi duyệt. Thiếu component thì Claude hỏi bạn, không tự tạo.
- **Sản phẩm chưa có UI:** bạn đưa app tham khảo, Claude dựng cùng một màn theo 2-3 phong cách. Bạn chốt một, rồi Claude mới làm các màn khác.

Bạn chỉ làm bước này một lần. Các tính năng sau dùng lại `ui-context.md`.

## Ví dụ

**Thêm tính năng vào sản phẩm đã có UI**
```
/design-flow thêm tính năng đổi trả hàng
<link file Figma>
```
Tùy chọn, thêm khi cần:
```
Design system ở file riêng: <link file>
Màn mẫu ưu tiên: <link frame>
```

**Làm sản phẩm mới, chưa có UI**
```
/design-flow thiết kế app đặt lịch cắt tóc
Tham khảo: <app 1> vì hình ảnh đẹp, <app 2> vì đặt lịch nhanh
```

**Làm tiếp việc hôm trước**
```
/design-flow làm tiếp tính năng lọc đơn hàng
```

**Góp ý có trọng tâm**
```
/design-critique <link Figma>
Người dùng là nhân viên kho, dùng máy tính bảng, hay đeo găng tay.
Tôi lo nhất phần chọn nhiều đơn cùng lúc.
```

**Xử lý góp ý của người khác**
```
/design-critique
Sếp nói: "Logo to lên, thêm màu cho sinh động, bỏ bớt chữ đi."
```

**Soát lại sau khi sửa**
```
/design-handoff-check <link Figma>
Tôi đã sửa các lỗi chặn, soát lại giúp tôi.
```

## Tài liệu được lưu ở đâu?

```
docs/design/ui-context.md   quy tắc giao diện chung, màn mẫu, component
docs/design/loc-don-hang/
  brief.md           vấn đề, mục tiêu, phạm vi, danh sách state
  explore.md         các hướng và lý do chốt
  critique.md        góp ý theo mức độ
  handoff-check.md   kết quả soát trước bàn giao
```

Claude đọc các file này để biết việc đang ở bước nào. Bạn có thể sửa trực tiếp, và nên giữ nguyên tên file cùng dòng trạng thái ở đầu.

## Đọc kết quả

- **Chặn:** phải sửa trước khi đi tiếp.
- **Nên sửa:** dùng được nhưng gây chậm, dễ nhầm hoặc lệch design system.
- **Gợi ý:** làm khi có thời gian.

Trong critique, mục ghi **Giả thuyết** là Claude đoán về hành vi người dùng, nên kiểm tra với người thật. Mục ghi **Gu** là sở thích thẩm mỹ, bạn có thể bỏ qua.

## Mẹo

- **Đưa bối cảnh thật:** số liệu, câu nói của người dùng, ảnh sản phẩm hiện tại. Bối cảnh càng cụ thể, góp ý càng sát.
- **Nói "chưa rõ" khi chưa biết.** Claude sẽ ghi thành giả định cần kiểm chứng.
- **Soát từng màn hình hoặc section,** không soát cả file một lần.
- **Cứ phản biện:** "vì sao chọn hướng A?", "hướng nào hợp với người mới hơn?"

## Giới hạn

- Handoff check chỉ đọc, không sửa file Figma. Muốn Claude sửa thì yêu cầu riêng sau khi xem báo cáo.
- Kết quả contrast và vùng chạm từ script có thể báo nhầm, nhất là khi nền là ảnh. Hãy nhìn lại trước khi sửa.
- Critique không thay được usability test với người dùng thật.

## Gặp sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Gõ `/design-` không thấy lệnh | Kiểm tra đang mở đúng thư mục project, gõ `/reload-skills` hoặc mở phiên mới |
| Claude không đọc được Figma | Gõ `/mcp` xem kết nối, kiểm tra tài khoản Figma có quyền xem file |
| Gửi link project nhưng Claude không đọc được | Công cụ Figma chỉ đọc từng file. Gửi link file design system và file màn hình chính |
| Claude soát sai màn hình | Copy lại link từ đúng frame, link phải có `node-id` |
| Claude không chạy quy trình | Gõ `/design-flow`, vì skill không tự chạy |
| Màn mới trông khác sản phẩm | Kiểm tra `ui-context.md` có đúng màn mẫu chưa, rồi chạy `/design-critique` |
| Claude hỏi quá nhiều | Nói "đủ rồi, viết brief đi, phần thiếu ghi là giả định" |
| Claude nhảy sang viết code | Nói "đây là việc thiết kế, dùng design-flow" |

## Tùy chỉnh và chia sẻ

- **Sửa cách làm việc:** mỗi skill là một file `SKILL.md` trong `.claude/skills/<tên-skill>/`. Bạn có thể sửa trực tiếp hoặc nhờ Claude, ví dụ "thêm tiêu chí thương hiệu vào design-critique".
- **Dùng ở project khác:** chép 5 thư mục `design-*` trong `.claude/skills/` cùng file `CLAUDE.md`. Nếu project đó đã có `CLAUDE.md`, hãy thêm nội dung vào thay vì ghi đè.
- **Dùng cho mọi project trên máy:** chép 5 thư mục `design-*` vào `~/.claude/skills/`.
