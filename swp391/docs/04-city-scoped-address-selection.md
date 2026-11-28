# Quy trình chọn địa chỉ theo tỉnh/thành

Tài liệu Flow 1 mô tả quy trình chọn địa chỉ theo administrative boundary:

1. Client tìm tỉnh/thành bằng API cities và nhận `cityId` có polygon đã xác minh; giữ nguyên ID do provider trả về.
2. Khi tìm địa điểm, request phải kèm `cityId`. Kết quả được lọc theo quốc gia và boundary, sau đó kiểm tra quan hệ thuộc vùng bằng Geoapify Boundaries `part-of`. Thiếu boundary thì không xác nhận thành công, không fallback sang tìm toàn quốc.
3. Khi tạo/cập nhật yêu cầu, client gửi `cityId` và tọa độ cho cả pickup/delivery. Backend xác minh tọa độ trước khi ghi:
   - Sai quốc gia: `COUNTRY_MISMATCH`.
   - Ngoài tỉnh/thành đã chọn: `CITY_MISMATCH`.
4. Tên tỉnh/thành chính thức do server suy ra. ID và tên được lưu cùng yêu cầu và snapshot hợp đồng mới; snapshot đã phát hành không bị sửa.

Nguồn yêu cầu Geoapify cho thao tác scoped. Mapbox có thể render preview nhưng không thay thế việc xác minh boundary. Kiểm tra này chỉ chứng minh tọa độ thuộc ranh giới hành chính; không xác minh nội dung ghi chú tự do hoặc tên tòa nhà.

**Nguồn:** [backend/Application/Flow1/CityScope.md](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/CityScope.md)
