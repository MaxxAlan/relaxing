# Flow 6 — Nghiệm thu, bàn giao và hậu mãi

Theo tài liệu backend Flow 6, vòng đời bàn giao là `DRAFT → AWAITING_OTP → CONFIRMED`. Khi xác nhận, Trip thành COMPLETED, Request thành DELIVERED và Contract vẫn EFFECTIVE. Thao tác xác nhận tạo hoặc lấy settlement DRAFT trong cùng transaction.

Sau khi hóa đơn và nghĩa vụ thanh toán được đáp ứng đầy đủ, Manager tất toán sang SETTLED; thời hạn phản hồi/đánh giá mở theo policy FEEDBACK_WINDOW_HOURS. Số dư phải dựa trên snapshot hợp đồng đã ký và tiền SUCCESS.

Khiếu nại đi theo trạng thái `OPEN → IN_PROGRESS → RESOLVED`, do Manager xử lý. Khi khiếu nại và nghĩa vụ tiền đã được giải quyết, thời hạn feedback được mở lại; retry không được reset lặp. Hồ sơ chỉ đóng khi hết thời hạn và không còn nghĩa vụ. SUPPORT sau CLOSED không mở lại hồ sơ. Mỗi settlement có một đánh giá 1–5 sao.

IPN là căn cứ ghi nhận thanh toán; browser return không ghi nhận tiền. Sai chữ ký/merchant/số tiền và callback trùng không được làm tăng PaidAmount. Giao dịch muộn hoặc cần rà soát phải giữ trạng thái cần kiểm tra. Hoàn tiền cần provider xác minh được cấp phép; không được đánh dấu hoàn tiền thành công chỉ dựa vào reference client gửi.

**Nguồn:** [backend/docs/Flow6/README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/docs/Flow6/README.md)
