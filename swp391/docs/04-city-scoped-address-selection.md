# Quy trình chọn địa chỉ theo tỉnh/thành

> Tổng hợp từ tài liệu CityScope của Flow 1 trong repository nguồn.

## 1. Chọn tỉnh/thành

Client gọi `GET /api/locations/cities?q=...&country=...` để tìm tỉnh/thành/quận có administrative polygon đã xác minh. Client giữ nguyên `cityId` được trả về. Đây là ID do Geoapify cung cấp, không phải ID nội bộ dạng USER_/ROUTE_.

## 2. Tìm địa điểm bên trong tỉnh/thành

Client gọi `GET /api/locations/search` và phải gửi kèm `cityId`. Kết quả được lọc theo quốc gia và ranh giới hành chính, sau đó kiểm tra độc lập bằng Geoapify Boundaries `part-of`.

Không có dữ liệu boundary thì không được trả kết quả xác minh thành công; không fallback sang tìm kiếm phạm vi toàn quốc.

## 3. Lưu địa chỉ vào yêu cầu

Khi tạo/cập nhật yêu cầu vận chuyển, client gửi:
- `pickup.cityId` và tọa độ pickup;
- `delivery.cityId` và tọa độ delivery.

Backend kiểm tra tọa độ thực tế trước transaction ghi dữ liệu:
- Sai quốc gia: `COUNTRY_MISMATCH`.
- Ngoài ranh giới tỉnh/thành đã chọn: `CITY_MISMATCH`.

Tên tỉnh/thành được server suy ra từ dữ liệu xác minh; client không tự quyết định nhãn chính thức.

## 4. Lưu trữ và snapshot

Các trường pickup/delivery city ID và city name nullable được lưu trên transport request. Snapshot hợp đồng mới bao gồm các giá trị này; snapshot hợp đồng đã phát hành không bị viết lại.

Không có bảng master tỉnh/thành toàn cầu hoặc nhập toàn bộ polygon vào database. Metadata city được cache trong bộ nhớ sáu giờ, còn thao tác lưu/tìm kiếm vẫn kiểm tra containment qua provider.

## 5. Quy tắc xác minh

- Place ID của cùng một boundary có thể có biểu diễn khác nhau; đối chiếu membership theo OSM object type và ID, không dựa vào tên dịch hoặc chuỗi place ID thô.
- Geoapify là provider cần thiết cho các thao tác có city scope.
- OSM/Mapbox adapter trả lỗi CITY_PROVIDER_UNSUPPORTED cho thao tác scoped; Mapbox vẫn có thể dùng riêng để render bản đồ xem trước.
- Việc kiểm tra chỉ xác nhận tọa độ thuộc boundary hành chính đã chọn. Nó không xác nhận ghi chú tự do, tên tòa nhà hoặc nhãn địa chỉ do người dùng nhập có mô tả chính xác vị trí đó hay không.

## Nguồn
- [backend/Application/Flow1/CityScope.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/CityScope.md)
