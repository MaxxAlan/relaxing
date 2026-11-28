# Tổng quan nghiệp vụ — Racehorse Transport System

## 1. Mục tiêu hệ thống

Hệ thống quản lý và điều phối vận chuyển ngựa đua xuyên quốc gia. Nghiệp vụ bao gồm tiếp nhận yêu cầu, hồ sơ sức khỏe/kiểm dịch, lập kế hoạch vận chuyển, theo dõi theo các mốc hành trình, xử lý sự cố và bàn giao tại điểm đến.

Hệ thống theo dõi tiến độ dựa trên **checkpoint/milestone**; mô tả tổng quan của đề tài nêu rõ không theo dõi GPS liên tục.

## 2. Sáu luồng nghiệp vụ

### Flow 1 — Đặt chuyến và ký hợp đồng
Khách hàng gửi yêu cầu vận chuyển và thông tin ngựa. Hệ thống hỗ trợ báo giá, chuẩn bị hợp đồng điện tử, xác nhận điều khoản bằng OTP gửi email và thu tiền đặt cọc qua VNPay.

### Flow 2 — Kiểm dịch và hồ sơ y tế
Bác sĩ thú y/chuyên viên thẩm định sức khỏe ngựa, hồ sơ tiêm phòng và giấy tờ kiểm dịch phục vụ thủ tục hải quan xuyên biên giới.

### Flow 3 — Lập kế hoạch và điều phối
Điều phối viên thiết kế hành trình đường bộ hoặc kết hợp chuyến bay trung chuyển; phân bổ xe chuyên dụng, tài xế và nhân sự đi kèm.

### Flow 4 — Thực hiện và cập nhật tiến độ
Người thực hiện cập nhật các mốc như xuất phát, trạm kiểm soát, chặng bay và đến nơi; cập nhật ETA, cảnh báo trễ mốc, nhật ký chăm sóc sức khỏe và bằng chứng hình ảnh/tài liệu.

### Flow 5 — Xử lý sự cố và chuyển tuyến cứu hộ
Khi xảy ra sự cố như xe hỏng, thời tiết xấu hoặc điểm đón bị chặn, nhân sự phụ trách ghi nhận sự cố, đề xuất phương án thay đổi điểm đón/tuyến đường và điều phối nguồn lực thay thế.

### Flow 6 — Nghiệm thu và bàn giao
Tại điểm đến, các bên kiểm tra tình trạng ngựa, lập biên bản bàn giao, xác nhận hoàn tất, xử lý phần thanh toán còn lại và lập báo cáo tổng kết chuyến đi.

## 3. Các nhóm người dùng được thể hiện trong tài liệu dự án

- **Customer — Khách hàng:** tạo yêu cầu, quản lý hồ sơ ngựa, theo dõi và thanh toán.
- **Manager — Quản lý:** duyệt yêu cầu, xử lý hợp đồng, quản lý các quyết định và báo cáo.
- **Coordinator — Điều phối viên:** quản lý tuyến đường, đội xe, nhân sự và chuyến bay.
- **Specialist/Veterinarian — Chuyên viên/Bác sĩ thú y:** xử lý kiểm dịch và hồ sơ sức khỏe.
- **Driver — Tài xế:** nhận chuyến, cập nhật hành trình và báo cáo sự cố.
- **Admin — Quản trị viên:** quản trị hệ thống.

Danh sách vai trò được lấy từ quy ước phân chia feature theo vai trò của tài liệu frontend gốc. Chi tiết permission cho từng API/hành động phải tra cứu ma trận quyền và hợp đồng API tương ứng; tài liệu tổng quan này không thay thế ma trận đó.

## 4. Các nguyên tắc nghiệp vụ xuyên suốt

- Yêu cầu, hợp đồng, thanh toán, kiểm dịch, điều phối, thực hiện chuyến và bàn giao là các giai đoạn liên quan nhau; không coi một bước thành công là toàn bộ chuyến đã hoàn tất.
- Theo dõi hành trình theo mốc kiểm soát; không mặc định có GPS tracking liên tục.
- Hồ sơ sức khỏe và chứng từ cần gắn với ngựa/yêu cầu/chuyến vận chuyển tương ứng.
- Trạng thái phải được xác nhận theo nghiệp vụ và bằng chứng thực tế, không được tự suy từ ETA hoặc dữ liệu hiển thị.
- Các quyết định duyệt, ký, thanh toán, xác nhận mốc và bàn giao cần được giới hạn theo vai trò.

## 5. Phạm vi tài liệu hiện có

README nguồn mô tả cả sáu flow ở mức tổng quan. Tài liệu nghiệp vụ chi tiết được tìm thấy và tổng hợp riêng trong workspace này gồm Flow 1, Flow 6 và quy trình xác minh địa chỉ tỉnh/thành. Với Flow 2–5, chưa thấy tài liệu Markdown nghiệp vụ độc lập tương đương trong cây tài liệu đã rà soát; phần mô tả ở trên chỉ giữ ở mức tổng quan, không tự bổ sung quy tắc chi tiết.

## Nguồn
- [README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/README.md)
- [frontend/CODING_RULES.md — phân chia vai trò](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/CODING_RULES.md)
