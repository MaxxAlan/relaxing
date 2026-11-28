# Tổng quan nghiệp vụ — Racehorse Transport System

Hệ thống quản lý và điều phối vận chuyển ngựa đua xuyên quốc gia, gồm sáu luồng liên kết:

1. **Flow 1 — Đặt chuyến và ký hợp đồng:** khách hàng gửi yêu cầu vận chuyển, cung cấp thông tin ngựa, nhận báo giá, ký hợp đồng điện tử qua OTP email và thanh toán đặt cọc VNPay.
2. **Flow 2 — Kiểm dịch và hồ sơ y tế:** bác sĩ thú y/chuyên viên thẩm định sức khỏe, tiêm phòng và hồ sơ kiểm dịch.
3. **Flow 3 — Lập kế hoạch và điều phối:** điều phối viên lập tuyến đường bộ hoặc hành trình kết hợp hàng không, phân bổ xe và nhân sự.
4. **Flow 4 — Thực hiện hành trình:** cập nhật mốc xuất phát, checkpoint, chặng bay, ETA, cảnh báo trễ, nhật ký chăm sóc và bằng chứng.
5. **Flow 5 — Xử lý sự cố:** ghi nhận sự cố vận chuyển, đề xuất đổi điểm/tuyến và điều phối phương án thay thế.
6. **Flow 6 — Nghiệm thu và bàn giao:** kiểm tra ngựa tại điểm đến, lập biên bản, tất toán và báo cáo chuyến đi.

Theo mô tả nguồn, theo dõi tiến độ dựa trên checkpoint/milestone, không phải GPS liên tục.

Các vai trò được tài liệu frontend phân chia gồm Customer, Manager, Coordinator, Specialist/Veterinarian, Driver và Admin. Mô tả nhiệm vụ theo vai trò: khách hàng quản lý yêu cầu/ngựa/theo dõi/thanh toán; quản lý duyệt và báo cáo; điều phối viên quản lý tuyến/xe/nhân sự/chuyến bay; chuyên viên xử lý kiểm dịch; tài xế cập nhật hành trình và sự cố; admin quản trị hệ thống.

**Nguồn:** [README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/README.md) · [frontend/CODING_RULES.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/CODING_RULES.md)
