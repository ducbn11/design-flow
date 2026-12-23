---
name: design-critique
description: Use ONLY when the user types /design-critique, or explicitly asks in their message for this skill or a design critique ("chạy design-critique", "critique màn này"), or when another design-* skill the user started hands off to it. Do NOT use on your own initiative for ordinary design, Figma, or UI requests that do not ask for it.
---

# Design Critique

Đánh giá thiết kế có giải quyết đúng vấn đề, có đồng bộ với sản phẩm và có đủ đẹp không. Mỗi góp ý phải chỉ ra được vị trí, ảnh hưởng tới người dùng và cách sửa.

Critique hỏi "thiết kế có đúng không". `design-handoff-check` hỏi "file có đủ và sạch để dev làm không". Không soát token hay tên layer ở đây.

## Các bước

1. **Lấy bối cảnh.** Đọc `brief.md` và `explore.md` trong `docs/design/<ten-tinh-nang>/`. Không có thì hỏi một câu: "Ai dùng màn này và cần làm xong việc gì?" Đọc thêm `docs/design/ui-context.md` để lấy màn mẫu và app tham khảo.
2. **Xem thiết kế thật.** Với link Figma: gọi `create_session`, rồi `get_metadata` và `get_screenshot` cho từng màn. Chụp cả màn mẫu trong `ui-context.md` để so cạnh nhau. Không góp ý về màn chưa nhìn thấy.
3. **Đi thử luồng.** Đóng vai người dùng trong brief, đi từng bước. Mỗi bước trả lời: họ có biết phải làm gì, có thấy chỗ để làm, có biết mình đã làm đúng không?
4. **Soát theo tiêu chí** dưới đây.
5. **Lọc và xếp hạng.** Giữ các vấn đề ảnh hưởng thật, gộp những cái cùng nguyên nhân.
6. **Trả kết quả** theo mẫu, lưu tại `docs/design/<ten-tinh-nang>/critique.md`.

## Tiêu chí

| Nhóm | Câu hỏi |
|---|---|
| Mục tiêu | Màn hình có phục vụ mục tiêu trong brief? Có phần nào không phục vụ gì? |
| Thứ bậc | Nhìn 3 giây có biết đây là đâu và việc chính là gì? |
| Luồng | Có bước thừa, ngõ cụt, chỗ không quay lại được? |
| Phản hồi | Sau mỗi thao tác, người dùng có biết chuyện gì xảy ra? |
| Lỗi | Có ngăn lỗi trước không? Thông báo có chỉ cách sửa? |
| Tải nhận thức | Có bắt nhớ thông tin từ màn khác, hoặc chọn quá nhiều thứ một lúc? |
| Nhất quán | Cùng một việc có cùng cách làm và cùng tên gọi? |
| Nội dung | Nhãn nút nói rõ kết quả? Có thuật ngữ nội bộ? |
| Tiếp cận | Có chỗ chỉ dùng màu để truyền tin? Chữ có dễ đọc? |

### Đồng bộ với màn mẫu

Đặt ảnh màn đang xem cạnh ảnh màn mẫu rồi trả lời. Chưa có `ui-context.md` thì tự chọn 2-3 màn khác trong cùng file Figma làm mẫu, theo phần "Tự đọc file Figma" trong [ui-foundation.md](../design-flow/ui-foundation.md), và nói rõ đã so với màn nào. File không có màn nào khác thì ghi "Chưa kiểm, không có màn để so".

| Nhóm | Câu hỏi |
|---|---|
| Cùng sản phẩm | Bỏ logo đi, có nhận ra hai màn cùng một app không? Điểm nào lộ ra là khác? |
| Khung | Đầu trang, điều hướng, vị trí nút chính có giống màn mẫu? |
| Nhịp và mật độ | Lề, khoảng cách, lượng nội dung trên một màn có tương đương? |
| Chữ và màu | Cùng cấp thông tin có dùng cùng kiểu chữ và cùng vai trò màu? |
| Hình khối | Bo góc, viền, bóng, kiểu icon, hình ảnh có cùng một kiểu? |
| Component | Có phần nào tự vẽ trong khi sản phẩm đã có component tương đương, hoặc chưa được duyệt? |

### Thẩm mỹ

| Nhóm | Câu hỏi |
|---|---|
| Điểm nhấn | Mỗi màn có một điểm thu hút rõ ràng, hay mọi thứ nặng như nhau? |
| Chữ | Các cấp chữ có chênh nhau đủ để thấy ngay? Có quá nhiều cỡ hoặc độ đậm? |
| Khoảng cách | Phần liên quan có gần nhau hơn phần không liên quan? Có mảng trống vô nghĩa hoặc chỗ chật? |
| Màu | Mỗi màu có vai trò? Có quá nhiều mảng màu mạnh tranh nhau? |
| Độ hoàn thiện | Icon cùng bộ, căn thẳng hàng, hình ảnh đủ chất lượng, màn trống và lỗi cũng được chăm chút? |
| So với thị trường | Đặt cạnh app tham khảo, màn này có sơ sài hoặc cũ hơn không? Nêu cụ thể thiếu gì. Không có app tham khảo thì ghi "Chưa kiểm". |

Góp ý thẩm mỹ phải chỉ được vào một câu hỏi ở trên và một chỗ cụ thể, khi đó nó là **Quan sát**. Chỉ là thích hay không thích thì là **Gu**.

## Cách viết một góp ý

`<Vị trí>: <điều quan sát được> → <ảnh hưởng tới người dùng>. Thử: <cách sửa>`

- Chưa đạt: "Nút trông hơi chìm, nên làm nổi hơn."
- Đạt, về đồng bộ: "Màn lọc đơn, thẻ đơn hàng: viền xám, bo 4px, trong khi màn mẫu 'Trang chủ' dùng bóng nhẹ, bo 16px → trông như app khác, giảm tin cậy. Thử: dùng component `Card` của thư viện."
- Đạt: "Màn thanh toán, nút 'Tiếp tục': cùng kiểu với nút 'Lưu nháp' bên cạnh → người dùng dễ bấm nhầm và tưởng đã trả tiền. Thử: để 'Lưu nháp' thành nút chữ, đổi nhãn chính thành 'Thanh toán 250.000đ'."

Đánh dấu nguồn của từng góp ý:
- **Quan sát:** thấy trực tiếp trong thiết kế hoặc trái với brief.
- **Giả thuyết:** đoán về hành vi người dùng, cần test.
- **Gu:** sở thích thẩm mỹ. Tối đa 2 mục, để riêng.

## Mức độ

- **Chặn:** người dùng chính không hoàn thành được việc chính, hoặc dễ gây hậu quả khó đảo ngược.
- **Nên sửa:** hoàn thành được nhưng chậm, dễ nhầm; hoặc lệch rõ so với màn mẫu, hoặc trông sơ sài hơn hẳn app tham khảo.
- **Gợi ý:** cải thiện nhỏ.

## Mẫu critique.md

```markdown
# Critique: <tên>, vòng <n>

Ngày: <ngày>
Đã xem: <màn hình, link>
Nhận định chung: <1-2 câu: đã giải quyết được vấn đề trong brief chưa, điều quan trọng nhất cần đổi>

## Đồng bộ và thẩm mỹ
Đã so với: <màn mẫu, app tham khảo | không có>
| Nhóm | Kết quả | Bằng chứng |
|---|---|---|
| <mọi nhóm trong hai bảng Đồng bộ và Thẩm mỹ> | Đạt / Chưa đạt / Chưa kiểm | <chỗ cụ thể> |

## Giữ lại
- <điểm đang hiệu quả>: <vì sao, để không sửa mất>

## Chặn
- [ ] ...

## Nên sửa
- [ ] ...

## Gợi ý
- [ ] ...

## Cần test với người dùng
- <giả thuyết>: <nhiệm vụ để kiểm tra>

## Chưa xem được
- <màn hình hoặc tương tác thiếu>
```

Không tìm thấy vấn đề chặn thì nói thẳng là không có. Vòng sau: đánh dấu mục đã xử lý sau khi xem lại thiết kế mới, rồi tìm vấn đề phát sinh do chỗ vừa sửa.

## Xử lý góp ý từ người khác

Khi designer đưa góp ý của sếp, khách hàng hoặc dev:

1. Tách **vấn đề** khỏi **giải pháp** họ đề nghị. "Làm logo to lên" có thể nghĩa là "chưa nhận ra thương hiệu".
2. Đối chiếu với brief, xếp vào: làm theo, làm cách khác, cần hỏi lại, không làm.
3. Với "làm cách khác" và "không làm": soạn sẵn câu trả lời ngắn có lý do gắn với mục tiêu.
4. Hai góp ý mâu thuẫn nhau thì nêu ra để người có quyền quyết định chốt.
