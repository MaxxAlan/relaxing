# Flow 1 — Đặt chuyến và hợp đồng

> Tổng hợp từ tài liệu Flow 1 của repository nguồn. Các trạng thái và quy tắc dưới đây phản ánh nội dung được ghi trong tài liệu nguồn, không phải kết quả kiểm thử độc lập của workspace này.

## 1. Phạm vi

Flow 1 bao gồm hồ sơ ngựa, tạo yêu cầu vận chuyển, rà soát yêu cầu, chuẩn bị và phát hành hợp đồng, xác nhận điều khoản, OTP ký hợp đồng, thanh toán đặt cọc, hủy yêu cầu và bàn giao sang giai đoạn chuyến đi.

## 2. Vòng đời yêu cầu

Tài liệu nguồn mô tả luồng chính:

`PENDING_REVIEW → CONTRACT_PREPARATION → CONTRACT_READY → DEPOSIT_VERIFIED → ACTIVATED`

Ngoài luồng chính có các nhánh xử lý sửa đổi, từ chối và hủy. Manager là vai trò xử lý hàng đợi duyệt yêu cầu với các kết quả chấp nhận, yêu cầu chỉnh sửa hoặc từ chối.

Khi khách hàng gửi lại yêu cầu ở trạng thái được yêu cầu chỉnh sửa, yêu cầu được đưa lại vào hàng đợi rà soát. Cơ chế Idempotency-Key được dùng để ngăn tạo trùng yêu cầu khi client retry cùng một lần gửi.

## 3. Hợp đồng và ký điện tử

- Hợp đồng được tạo từ snapshot thông tin thương mại, các bên, ngựa, lịch vận chuyển, điều khoản và policy tại thời điểm phát hành.
- Nội dung hợp đồng đã phát hành gắn với version đã lưu; gia hạn deadline là thay đổi metadata, không được sửa ngược điều khoản/snapshot lịch sử.
- Khách hàng chấp nhận điều khoản của đúng version; thời điểm chấp nhận được lưu cho version đó.
- OTP ký gắn với version hợp đồng. OTP sai vẫn phải ghi nhận số lần thử; không dùng OTP cố định, cơ chế bypass hoặc ký giả.
- Khi ký thành công, hợp đồng chuyển sang EFFECTIVE, version chuyển SIGNED và hệ thống tạo đúng một Trip Plan ở trạng thái PLANNING. Retry thao tác ký không được tạo thêm chuyến.
- Tài liệu nguồn ghi nhận hợp đồng được khách xem trực tiếp trên web; không yêu cầu tạo PDF cho hợp đồng Flow 1.

## 4. Thanh toán đặt cọc

- Thanh toán sử dụng phiên VNPay.
- Chỉ callback/IPN đã xác minh chữ ký, merchant, số tiền và reference mới được ghi nhận là bằng chứng thanh toán.
- Callback lặp không được cộng tiền lần thứ hai.
- Tiền đến muộn, sau hủy/hết hạn, sai version hoặc sau khi phiên đã báo FAILED phải được đưa vào trạng thái cần rà soát (REVIEW_REQUIRED), không tự kích hoạt yêu cầu.
- Tài liệu Flow 1 nêu không có endpoint để Manager xác nhận tiền thủ công.
- Quy tắc hoàn tiền được mô tả là cập nhật trạng thái RefundStatus; không đồng nghĩa hệ thống thực hiện lệnh chuyển tiền qua ngân hàng.

## 5. Policy, báo giá và tiền tệ

- Policy được tra theo phạm vi: quốc gia đích → hình thức vận chuyển → cấu hình GLOBAL.
- Nếu policy đã có nhưng sai kiểu dữ liệu, đơn vị hoặc miền giá trị thì phải báo lỗi; không âm thầm bỏ qua để lấy mức fallback thấp hơn.
- Dự toán của Manager lấy dữ liệu COST_RATE, tọa độ và các giả định cấu hình rõ ràng.
- Giá trị tiền trong tài liệu Flow 1 sử dụng VND nguyên.

## 6. Lịch vận chuyển và tính khả dụng của ngựa

Tài liệu nguồn mô tả:
- Ngày dự kiến vận chuyển và ngày dự kiến giao được nhận theo định dạng yyyy-MM-dd.
- Ngày giao phải bằng hoặc sau ngày bắt đầu vận chuyển.
- Kiểm tra ngựa có bị trùng lịch trên toàn khoảng, bao gồm cả ngày đầu và ngày cuối.
- Việc kiểm tra khả dụng khi chọn ngựa không tự giữ chỗ; khi gửi yêu cầu, backend kiểm tra lại.
- Hộ chiếu phải còn hạn đến ngày giao dự kiến.

## 7. Hồ sơ và quyền truy cập

- Hồ sơ ngựa và giấy tờ được quản lý theo ngựa/yêu cầu.
- Việc tải giấy tờ phải kiểm tra quyền người dùng và đúng bản ghi tài liệu; có thể tồn tại nhiều tài liệu cùng loại.
- Nhận/tải tài liệu không đồng nghĩa tài liệu đã được xác minh (VERIFIED).
- Tài liệu được lưu ở vùng private; không phục vụ tùy ý đường dẫn file.

## 8. Chăm sóc và lưu ý sức khỏe

Các tên trường nghiệp vụ được ghi trong tài liệu Flow 1:
- `healthNotes`: ghi chú sức khỏe đặc biệt của hồ sơ ngựa.
- `careInstructions`: chỉ dẫn chăm sóc cho yêu cầu vận chuyển.
- `horseNotes`: chỉ dẫn riêng theo từng HorseID trong một yêu cầu.

Không gộp ba ý nghĩa này thành một trường dùng chung.

## 9. Địa chỉ lấy/đích

Yêu cầu có thông tin địa điểm nhận và giao. Với các địa chỉ theo tỉnh/thành, áp dụng quy trình xác minh cityId và tọa độ riêng tại [04 — Quy tắc chọn địa chỉ](04-city-scoped-address-selection.md).

## 10. Nguồn
- [backend/Application/Flow1/README.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/README.md)
- [backend/Application/Flow1/CityScope.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/CityScope.md)
