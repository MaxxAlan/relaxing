# Flow 1 — Đặt chuyến và hợp đồng

Flow 1 bao gồm hồ sơ ngựa, tạo và rà soát yêu cầu, chuẩn bị/phát hành hợp đồng, chấp nhận điều khoản, OTP ký, đặt cọc, hủy và bàn giao sang giai đoạn chuyến đi.

**Vòng đời chính:** `PENDING_REVIEW → CONTRACT_PREPARATION → CONTRACT_READY → DEPOSIT_VERIFIED → ACTIVATED`. Có nhánh yêu cầu chỉnh sửa, từ chối và hủy; Manager xử lý hàng đợi duyệt.

Hợp đồng phát hành là snapshot theo version, gồm thông tin thương mại, các bên, ngựa, lịch và điều khoản. Gia hạn deadline không được sửa nội dung lịch sử. OTP ký gắn với đúng version; OTP sai phải tăng bộ đếm. Ký hợp lệ chuyển Contract thành EFFECTIVE, version thành SIGNED và tạo đúng một Trip Plan PLANNING; retry không tạo chuyến trùng.

VNPay chỉ được ghi nhận khi IPN xác minh đúng chữ ký, merchant, số tiền và reference. Callback lặp không cộng tiền lần hai. Giao dịch muộn/sai version/sau hủy hoặc phiên FAILED phải được đưa đi rà soát, không tự kích hoạt yêu cầu. Không có xác nhận thanh toán thủ công cho Manager; RefundStatus không đồng nghĩa hệ thống chuyển tiền.

Policy theo phạm vi quốc gia đích → hình thức vận chuyển → GLOBAL. Tiền dùng VND nguyên. Ngày giao phải bằng hoặc sau ngày bắt đầu; kiểm tra xung đột lịch ngựa bao gồm cả hai đầu khoảng thời gian.

**Nguồn:** [backend/Application/Flow1/README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/README.md)
