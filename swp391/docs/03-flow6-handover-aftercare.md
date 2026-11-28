# Flow 6 — Nghiệm thu, bàn giao và hậu mãi

> Tổng hợp từ tài liệu backend Flow 6 của repository nguồn, cập nhật trong tài liệu nguồn ngày 02/11/2026. Đây là mô tả quy trình được ghi trong tài liệu, không phải chứng nhận tích hợp ngân hàng, email hoặc frontend.

## 1. Vòng đời bàn giao

Tài liệu nguồn mô tả trạng thái bàn giao:

`DRAFT → AWAITING_OTP → CONFIRMED`

Khi bàn giao được xác nhận:
- Trip chuyển sang COMPLETED.
- Transport Request chuyển sang DELIVERED.
- Contract vẫn EFFECTIVE.

Việc xác nhận tạo hoặc lấy một settlement DRAFT ngay trong giao dịch để khách hàng có thể ghi nhận vấn đề trước khi thanh toán đầy đủ.

## 2. Tất toán

- Sau khi hóa đơn được phát hành và nghĩa vụ thanh toán được đáp ứng đầy đủ, Manager thực hiện tất toán sang SETTLED.
- Khi settlement được SETTLED, thời hạn phản hồi/đánh giá được mở theo policy FEEDBACK_WINDOW_HOURS.
- Tổng tiền phải dựa trên snapshot hợp đồng đã ký và các khoản thanh toán SUCCESS; không tự lấy giá hiện tại để thay cho giá trong hợp đồng đã ký.
- Không tái định giá bằng CHARGE/DISCOUNT sau SETTLED; điều chỉnh giảm không được xóa số tiền đã nhận.

## 3. Khiếu nại sau bàn giao

Vòng đời khiếu nại:
`OPEN → IN_PROGRESS → RESOLVED`

Manager phản hồi và xử lý khiếu nại. Khi tất cả khiếu nại và nghĩa vụ tiền đã được giải quyết, hệ thống mở lại đầy đủ thời hạn feedback theo policy; thao tác retry không được reset thời hạn lặp đi lặp lại.

## 4. Đóng hồ sơ và đánh giá

- Hồ sơ chỉ đóng sau khi hết thời hạn feedback và không còn nghĩa vụ cần xử lý.
- SUPPORT sau khi hồ sơ đã CLOSED không mở lại hồ sơ.
- Mỗi settlement có một đánh giá từ 1 đến 5 sao.

## 5. Thanh toán và đối soát

- IPN VNPay là căn cứ ghi nhận kết quả thanh toán; browser return không phải bằng chứng ghi nhận tiền.
- IPN sai chữ ký, merchant hoặc số tiền không được làm tăng PaidAmount.
- IPN trùng không được ghi nhận thanh toán lần hai.
- Giao dịch đến muộn hoặc cần kiểm tra tài chính phải được giữ trạng thái cần rà soát; không tự bỏ cờ đối soát để cho phép tất toán/đóng.
- Tài liệu nguồn nêu việc hoàn tiền cần một adapter/provider xác minh được tổ chức cho phép. Reference do client gửi không đủ để ghi nhận hoàn tiền thành công; không được giả định ứng dụng đang trực tiếp chuyển tiền.

## 6. OTP và xác nhận bàn giao

- OTP bàn giao được gửi qua email; không log plaintext OTP.
- Hạn mã và số lần nhập sai được lưu trong dữ liệu nghiệp vụ hiện có.
- Gửi lại OTP không reset số lần nhập sai.
- Gửi OTP lỗi phải làm thao tác chuyển trạng thái rollback; mã email gửi ra nhưng không có giao dịch commit không được coi là mã hợp lệ.
- Các quy tắc TTL, cooldown và số lần thử lấy từ BUSINESS_POLICY, không hardcode theo ví dụ cấu hình.

## 7. Những điểm cần phân biệt

- ETA không đủ để kết luận chuyến đã đến nơi. Tài liệu nguồn yêu cầu xác nhận đích đến từ checkpoint/route segment đã hoàn thành và có thời gian thực tế.
- Một ảnh/PDF hoặc trạng thái hiển thị không tự chứng minh việc bàn giao đã hoàn tất; phải có bản ghi bàn giao và trạng thái hợp lệ.
- Thử nghiệm dùng SMTP capture và payment signature test không đồng nghĩa đã xác nhận gửi email thật hoặc giao dịch ngân hàng thật.

## 8. Nguồn
- [backend/docs/Flow6/README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/docs/Flow6/README.md)
