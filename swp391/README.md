# SWP391 — Racehorse Transport System
## Đề cương nghiệp vụ, kiến trúc kỹ thuật và kế hoạch triển khai Node.js + React

> **Mục đích:** README này là bản định hướng trước khi code. Tài liệu mô tả hệ thống phải giải quyết vấn đề gì, cần những khối kỹ thuật nào, từng khối phải làm gì, cần build/test gì và nhóm phải nghiên cứu gì trước khi triển khai.
>
> **Phạm vi chuyển đổi:** Backend nguồn hiện tại dùng ASP.NET Core 8/C#. Mục tiêu là chuyển backend sang Node.js/TypeScript. Frontend nguồn đã dùng React 19/TypeScript/Vite, vì vậy không cần viết lại frontend chỉ để đổi công nghệ. Cần rà soát và tích hợp lại frontend với API Node.js.

---

# 1. Tổng quan dự án

## 1.1. Bài toán cần giải quyết

Racehorse Transport System là hệ thống quản lý và điều phối vận chuyển ngựa đua xuyên quốc gia. Một chuyến vận chuyển không chỉ là đặt xe và xem vị trí. Hệ thống phải phối hợp nhiều vai trò, hồ sơ, phương thức vận chuyển và điều kiện nghiệp vụ:

- Khách hàng đăng ký ngựa và yêu cầu vận chuyển.
- Quản lý tiếp nhận, xem xét yêu cầu, hợp đồng và tài chính.
- Chuyên viên/bác sĩ thú y xử lý hồ sơ sức khỏe, kiểm dịch, bảo hiểm và giấy tờ.
- Điều phối viên xây dựng hành trình, chọn phương tiện và phân bổ nhân sự.
- Tài xế/nhân sự đi kèm thực hiện chuyến đi và cập nhật các mốc vận hành.
- Khi có sự cố, hệ thống phải hỗ trợ điều phối khắc phục, thay đổi phương án và thông báo các bên.
- Khi đến nơi, các bên xác nhận bàn giao, xử lý khoản phải thu, khiếu nại và đánh giá.

Hệ thống phải giữ được tính liên tục của hồ sơ từ yêu cầu ban đầu đến khi đóng chuyến; không để mỗi vai trò quản lý một bộ dữ liệu rời rạc.

## 1.2. Mục tiêu sản phẩm

1. Quản lý xuyên suốt vòng đời yêu cầu, hợp đồng, chuyến đi và bàn giao.
2. Quản lý hồ sơ ngựa, sức khỏe, kiểm dịch và chứng từ liên quan.
3. Hỗ trợ lập kế hoạch đường bộ, hàng không hoặc nhiều phương thức kết hợp.
4. Quản lý phương tiện, tài xế, bác sĩ thú y, nhân viên đi kèm và năng lực vận chuyển.
5. Theo dõi chuyến theo checkpoint/milestone, không mặc định dùng GPS liên tục.
6. Quản lý sự cố, phương án khôi phục, phê duyệt và bằng chứng thực hiện.
7. Xử lý hợp đồng, OTP, thanh toán đặt cọc, thanh toán cuối và đối soát VNPay.
8. Có phân quyền theo vai trò, audit trail, test và quy trình triển khai có thể lặp lại.

## 1.3. Sáu luồng nghiệp vụ chính

| Flow | Tên luồng | Kết quả cần đạt |
|---|---|---|
| 1 | Đặt chuyến và ký hợp đồng | Yêu cầu được duyệt, hợp đồng được phát hành/ký, tiền đặt cọc được xác minh và Trip được tạo |
| 2 | Kiểm dịch và hồ sơ y tế | Hồ sơ sức khỏe, kiểm dịch, bảo hiểm và chứng từ được thẩm định; xác nhận tình trạng sẵn sàng hồ sơ |
| 3 | Lập kế hoạch và điều phối | Tuyến, chặng, xe, tài xế và nhân sự được chọn, kiểm tra, phê duyệt và xác nhận |
| 4 | Thực hiện và cập nhật hành trình | Chuyến được ghi nhận theo mốc thực tế, ETA, chăm sóc ngựa, chứng từ và chi phí |
| 5 | Xử lý sự cố và chuyển tuyến cứu hộ | Sự cố được tiếp nhận, đánh giá ảnh hưởng, khôi phục có phê duyệt/bằng chứng hoặc chuyển sang phương án kết thúc |
| 6 | Nghiệm thu và bàn giao | Ngựa được bàn giao, nghĩa vụ tiền được tất toán, khiếu nại/đánh giá được xử lý và hồ sơ được đóng |

## 1.4. Vai trò người dùng

| Vai trò | Trách nhiệm nghiệp vụ chính |
|---|---|
| Customer | Quản lý hồ sơ ngựa, gửi yêu cầu, xem hợp đồng, ký OTP, thanh toán, theo dõi hành trình, phản hồi sự cố và xác nhận/bình luận sau bàn giao |
| Manager | Duyệt yêu cầu, xử lý hợp đồng và quyết định quản lý, xem tài chính, phê duyệt phương án, tất toán và xử lý khiếu nại |
| Coordinator | Lập tuyến, phân bổ xe/nhân sự, theo dõi vận hành, xử lý kế hoạch khôi phục và các quyết định điều phối trong phạm vi quyền |
| Specialist / Veterinarian | Kiểm tra hồ sơ, quy định kiểm dịch, bảo hiểm, chứng từ và kết luận chuyên môn về sức khỏe |
| Driver / Escort | Kiểm tra trước khi khởi hành, cập nhật milestone, chăm sóc ngựa, báo cáo chi phí và sự cố |
| Admin | Quản trị tài khoản, vai trò và cấu hình hệ thống |

Quyền chi tiết phải được lập thành ma trận Role × Resource × Action. Không được chỉ ẩn nút ở frontend rồi coi đó là phân quyền.

## 1.5. Mạch liên kết toàn hệ thống

~~~text
CUSTOMER
   |
   v
FLOW 1: Request -> Review -> Contract -> OTP Sign -> Deposit
   |
   v
TRIP được tạo
   |
   +----------------------------+
   |                            |
   v                            v
FLOW 2: Medical/Docs       FLOW 3: Route/Resources
   |                            |
   +-------------+--------------+
                 |
                 v
       Readiness / Approval Gates
                 |
                 v
       FLOW 4: Trip Execution
                 |
           +-----+-----+
           |           |
           v           v
       Normal trip   FLOW 5: Incident
           |           |
           |      Recovery / Continue
           |           |
           +-----+-----+
                 |
                 v
       FLOW 6: Handover / Settlement
                 |
                 v
       Feedback / Closure
~~~

Flow 5 là luồng ngoại lệ có thể xuất hiện trong quá trình thực hiện chuyến, không phải một bước bắt buộc sau Flow 4. Flow 2 và Flow 3 cung cấp các điều kiện hồ sơ/vận hành phục vụ việc sẵn sàng khởi hành.

---

# 2. Hiện trạng nguồn và nguyên tắc chuyển đổi

## 2.1. Công nghệ của dự án nguồn

| Thành phần | Công nghệ đang có trong repository nguồn | Định hướng đích |
|---|---|---|
| Frontend | React 19, TypeScript, Vite, React Router 7, Leaflet | Giữ nền tảng React; rà soát và tích hợp lại API |
| Backend | ASP.NET Core 8 Web API, C# | Node.js + TypeScript |
| Backend architecture | Clean Architecture 4 tầng: Domain, Application, Infrastructure, WebApi | Modular Monolith + Clean Architecture boundaries |
| Database | Microsoft SQL Server 2022 | Tiếp tục dùng SQL Server 2022 |
| ORM | Entity Framework Core | Chọn ORM/driver Node.js sau khi làm POC SQL Server |
| API | REST, OpenAPI JSON contract-first | Tiếp tục REST + OpenAPI contract-first |
| Payment | VNPay | Giữ VNPay; viết adapter Node.js và kiểm chứng sandbox/IPN |
| Operations | Docker, Docker Compose | Giữ hướng container; bổ sung CI/CD có kiểm soát |

**Điểm cần nhớ:** React đã tồn tại ở dự án nguồn. Công việc chính là thay backend .NET và bảo đảm frontend không bị lệch API contract, không phải tạo một giao diện mới từ đầu.

## 2.2. Database nguồn

Repository nguồn có file khởi tạo database chính là HorseTransportDB/HorseTransportDB.sql và file cập nhật hợp đồng optional riêng. Phần đầu SQL ghi schema hiện hành có 37 bảng và 33 sequence. Script chính tạo/reset database HorseTransportDB, sau đó tạo schema và dữ liệu mẫu.

**Cảnh báo quan trọng:** HorseTransportDB.sql có thao tác DROP rồi tạo lại database. Chỉ chạy trên database test/local được phép xóa. Không chạy vào database nhóm đang sử dụng, staging hoặc production. Trước khi dùng làm baseline Node.js phải đọc toàn bộ DDL, index, constraint, trigger, sequence, default, quan hệ và seed data.

## 2.3. Không chuyển đổi theo kiểu dịch từng file C# sang TypeScript

Cần chuyển đổi theo **nghiệp vụ và hành vi**:

1. Lập danh mục endpoint, request/response, status code và quyền.
2. Lập danh mục entity, bảng, quan hệ, trạng thái và dữ liệu bắt buộc.
3. Ghi nhận quy tắc nghiệp vụ và transaction boundary.
4. Viết test mô tả hành vi cần giữ.
5. Thiết kế use case Node.js tương ứng.
6. Chạy contract/integration test để so sánh hành vi Node.js với baseline đã duyệt.

Không giữ controller quá lớn rồi đổi cú pháp C# thành JavaScript. Controller chỉ nhận HTTP request, xác thực dữ liệu đầu vào, gọi use case và trả response.

## 2.4. Nguyên tắc bảo toàn

- Không tự ý thay SQL Server bằng PostgreSQL/MySQL trong cùng đợt chuyển backend.
- Không tự ý đổi endpoint, JSON field, enum, status hoặc HTTP code khi frontend đang dùng.
- Không tự ý bỏ role, trạng thái, gate phê duyệt hoặc bước kiểm chứng.
- Không dùng mock success để thay thanh toán, ký hợp đồng, xác minh hồ sơ, bàn giao hoặc đối soát.
- Không dùng dữ liệu frontend làm nguồn quyết định quyền, tiền, trạng thái hay điều kiện hoàn tất.
- Không thay đổi schema trước khi có ERD, schema inventory và kế hoạch migration được review.
- Không bật ORM auto-sync để tự sửa/xóa schema trên database hiện hữu.
- Không đưa secret, thông tin khách hàng, dữ liệu ngựa thật hoặc file riêng tư vào Git.

---

# 3. Tech stack mục tiêu

Đây là **stack đề xuất cho bản Node.js + React**, không phải stack đang chạy trong source .NET. Version cụ thể của từng package phải được kiểm tra tương thích và khóa trong lockfile khi bắt đầu triển khai.

## 3.1. Stack chính

| Tầng | Công nghệ đề xuất | Dùng để làm gì |
|---|---|---|
| Runtime | Node.js 26 LTS | Runtime backend; ưu tiên nhánh LTS đang được hỗ trợ |
| Language | TypeScript | Type safety, DTO, domain model, interface và contract |
| Backend framework | NestJS | Module, controller, provider/DI, guard, pipe, interceptor, exception filter và test |
| Backend API | REST + OpenAPI 3.x | Giao tiếp giữa React và Node.js |
| Validation | class-validator/class-transformer hoặc giải pháp Zod thống nhất | Validate DTO, nested object, enum, date, numeric range và field không được phép |
| Database | Microsoft SQL Server 2022 | Giữ database nghiệp vụ hiện có |
| SQL Server driver | mssql / Tedious | Kết nối SQL Server từ Node.js |
| ORM đề xuất | TypeORM | Mapping entity/repository và transaction với SQL Server; phải POC trước khi chốt |
| Frontend | React 19 + TypeScript | Giao diện theo vai trò |
| Frontend build | Vite | Dev server, HMR và production build |
| Routing | React Router 7 | Routing và layout theo vai trò |
| Server state | TanStack Query hoặc giải pháp tương đương | Cache, loading, retry và đồng bộ dữ liệu API |
| Form | React Hook Form + validation schema | Form nhiều bước, validate và hiển thị lỗi |
| Map | Leaflet + Geoapify | Render bản đồ, tìm địa điểm, ranh giới hành chính và route data |
| Authentication | JWT + Google OAuth | Đăng nhập, nhận diện tài khoản và role |
| Email | SMTP adapter, có thể dùng Nodemailer | Gửi OTP và thông báo |
| Payment | VNPay adapter | Tạo payment session, nhận IPN và đối soát |
| File storage | Private local storage khi phát triển; S3-compatible storage khi triển khai nếu cần | Lưu hồ sơ ngựa, chứng từ, ảnh hành trình và biên bản |
| PDF | LibreOffice headless cho Flow 6 | Render biên bản bàn giao PDF khi đã cấu hình |
| Backend unit/integration test | Jest + Supertest | Test use case, HTTP API và database integration |
| Frontend unit/component test | Vitest + React Testing Library | Test component, hook, form và API mapping |
| End-to-end test | Playwright | Test hành trình theo vai trò trên trình duyệt |
| Container | Docker + Docker Compose | Môi trường local đồng nhất và đóng gói dịch vụ |
| CI/CD | GitHub Actions | Test, build, scan và triển khai có kiểm soát |
| Reverse proxy / HTTPS | Nginx + TLS certificate | Reverse proxy, HTTPS và static frontend |
| Logging | Structured JSON logger (ví dụ Pino) | Log có request/correlation ID và mức độ |
| Monitoring | Health checks; metrics/dashboard ở giai đoạn triển khai | Theo dõi lỗi, latency, tài nguyên và tình trạng dịch vụ |

Node.js 26 là nhánh Active LTS theo lịch phát hành Node.js tại thời điểm lập tài liệu. Không dùng nhánh Alpha cho môi trường chạy thật. React 19.3 đã được React công bố; source hiện dùng React 19 nên chỉ nâng patch/minor sau khi kiểm tra tương thích. Vite yêu cầu Node.js đủ mới, vì vậy phải kiểm tra runtime theo tài liệu Vite khi khởi tạo dự án.

## 3.2. Quyết định ORM cần được kiểm chứng

**Đề xuất bắt đầu POC với TypeORM + SQL Server driver (mssql/Tedious)** vì database hiện hữu có sequence, trigger, constraint và nhiều transaction nghiệp vụ. TypeORM có driver Microsoft SQL Server; Microsoft mô tả Tedious là driver TDS cho Node.js.

Chưa chốt ORM chỉ dựa vào cảm giác. POC bắt buộc phải chứng minh:

- Đọc đúng schema và kiểu dữ liệu của các bảng.
- Mapping khóa chính, khóa ghép, foreign key, default và sequence.
- Không làm mất trigger, index hoặc constraint.
- Thực hiện transaction và rollback chính xác.
- Xử lý đồng thời, lock và isolation level đúng.
- Truy vấn SQL Server đặc thù vẫn dùng parameterized query.
- Tạo migration diff không đề xuất xóa hoặc đổi schema ngoài ý muốn.

Prisma là lựa chọn khác có SQL Server connector, nhưng chỉ chọn nếu POC chứng minh mapping và transaction đáp ứng đầy đủ schema hiện tại. Không để hai ORM cùng tồn tại nếu không có lý do rõ ràng.

---

# 4. Kiến trúc tổng thể cần xây dựng

## 4.1. Mô hình triển khai

Bắt đầu bằng **Modular Monolith**: một backend Node.js có các module nghiệp vụ tách biệt, cùng một database và một quy trình build/deploy. Không tách thành microservices ngay từ đầu.

~~~text
                         INTERNET
                            |
                     HTTPS / NGINX
                            |
                +-----------+-----------+
                |                       |
             React SPA               /api/*
          React + Vite                  |
                |                       v
                |                NODE.JS APPLICATION
                |                   NestJS
                |                       |
                |        +--------------+--------------+
                |        |              |              |
                |     Identity       Business       Integration
                |      Module         Modules         Adapters
                |        |              |              |
                |        |       +------+------+       |
                |        |       |      |      |       |
                |        |      F1     F2     F3       |
                |        |      F4     F5     F6       |
                |        |       |      |      |       |
                |        +-------+------+------+-------+
                |                       |
                |                Repository / ORM
                |                       |
                |                  SQL SERVER
                |                       |
                |              Transactions / Data
                |                       |
                |              Audit / Notifications
                |                       |
                |                 Background Jobs
                |
                +------ Map / API response rendering

External adapters:
- Google OAuth
- VNPay
- SMTP / Email
- Geoapify
- Private File Storage
- LibreOffice PDF renderer (Flow 6)
~~~

## 4.2. Các lớp backend

| Lớp | Chứa gì | Trách nhiệm | Không được làm |
|---|---|---|---|
| Presentation | Controllers, Routes, Guards, Pipes, Interceptors, DTO validation | Nhận HTTP, kiểm tra đầu vào, xác thực quyền, gọi use case, serialize response | Không chứa SQL và business workflow dài |
| Application | Use Cases, Application Services, DTO, transaction orchestration | Điều phối một hành động nghiệp vụ và các bước liên quan | Không phụ thuộc trực tiếp vào ORM hoặc SDK bên ngoài |
| Domain | Entity, Value Object, Enum, Domain Service, Business Rule | Chứa quy tắc và trạng thái cốt lõi | Không phụ thuộc framework, HTTP hoặc SQL |
| Infrastructure | Repository, SQL Adapter, Email, Payment, Maps, Storage, PDF | Thực thi các cổng kỹ thuật và tích hợp ngoài | Không tự quyết định nghiệp vụ thay Application/Domain |

Ví dụ: xác nhận ký hợp đồng là một use case. Controller chỉ nhận request; use case kiểm tra version/OTP/quyền; repository lưu giao dịch; payment adapter không được tự quyết định trạng thái hợp đồng.

## 4.3. Module backend

Các module cần được tách theo domain, không tách theo loại file chung chung:

| Module | Phạm vi |
|---|---|
| Identity & Access | User, profile, login, JWT, Google OAuth, role, permission |
| Customer & Horse | Khách hàng, hồ sơ ngựa, chip, hộ chiếu, health notes, file |
| Booking / Flow 1 | Transport Request, review, quotation, contract, OTP, deposit, cancellation |
| Compliance / Flow 2 | Medical documents, quarantine, insurance, route requirements, clearance |
| Planning / Flow 3 | Trip Plan, route versions, route segments, fleet, crew, planning approvals |
| Execution / Flow 4 | Departure, milestones, ETA, health logs, evidence, expenses |
| Incident / Flow 5 | Incident, impact, tasks, recovery plan, customer communication, termination |
| Handover / Flow 6 | Delivery handover, OTP, revisions, settlement, invoice, feedback, closure |
| Payment | VNPay session, callback/IPN, reconciliation, payment ledger |
| Notification | In-app notification, email, reminders and alert delivery |
| File & Document | Private upload/download, file metadata, PDF generation |
| Audit | Lịch sử hành động, quyết định và thay đổi trạng thái |

Một module có thể có subdomain bên trong. Chỉ tách service riêng khi có lý do về tải, ownership hoặc triển khai độc lập; không tạo microservice để làm đẹp sơ đồ.

## 4.4. Kiến trúc frontend

React tiếp tục chia theo vai trò và domain:

~~~text
frontend/src/
  app/
    router/
    providers/
  features/
    auth/
    customer/
    manager/
    coordinator/
    specialist/
    driver/
    admin/
  shared/
    api/
    components/
    layouts/
    maps/
    hooks/
    utils/
  contracts/
  assets/
  App.tsx
  main.tsx
~~~

Việc cần làm:
- Giữ các màn hình và luồng React có thể tái sử dụng sau khi được phép dùng source.
- Rà soát route theo role và permission.
- Không gọi fetch trực tiếp rải rác trong component; đặt API client tại feature/shared API.
- Tách wire DTO từ backend khỏi view model trong UI; tạo mapper FromWire/ToWire.
- Các form phải xử lý loading, validation, empty state, error state và retry.
- Các thao tác tiền, trạng thái, phê duyệt và chữ ký phải hiển thị kết quả từ backend, không tự tính/đổi trạng thái ở client.

---

# 5. Các bài toán nghiệp vụ phải giải quyết theo từng Flow

## 5.1. Flow 1 — Đặt chuyến và ký hợp đồng

**Mục tiêu:** biến yêu cầu của Customer thành chuyến vận chuyển có hợp đồng hợp lệ và khoản đặt cọc đã xác minh.

### Các phần chức năng
1. Hồ sơ Customer và Horse.
2. Form tạo yêu cầu, ngày vận chuyển/ngày giao, điểm lấy và điểm giao.
3. Kiểm tra khả dụng của ngựa trong toàn bộ khoảng ngày.
4. Checklist hồ sơ theo ngựa và theo yêu cầu.
5. Hàng đợi duyệt của Manager.
6. Cost estimate và policy.
7. Soạn, lưu draft, phát hành và xem version hợp đồng.
8. Khách hàng chấp nhận điều khoản, nhận OTP và ký.
9. Tạo payment session VNPay, nhận IPN và đối soát.
10. Hủy yêu cầu/hợp đồng, ghi nhận nghĩa vụ hoàn cọc.
11. Tạo Trip và bàn giao sang Flow 2/3 sau khi điều kiện hợp lệ.

### Những bài toán quan trọng
- Trạng thái yêu cầu phải đúng vòng đời; không bỏ qua bước duyệt hoặc hợp đồng.
- Khách chỉ sửa đúng tài nguyên thuộc quyền sở hữu.
- Manager có thể accept, request changes hoặc reject; yêu cầu được chỉnh sửa phải quay lại đúng hàng đợi.
- Không cho chọn ngựa nếu lịch vận chuyển giao nhau với lịch đã có; kiểm tra lại trong transaction khi submit.
- Hộ chiếu/giấy tờ cần đáp ứng điều kiện hạn dùng tại ngày giao.
- Snapshot hợp đồng phải giữ nguyên nội dung đã phát hành; không lấy dữ liệu master hiện tại để viết lại hợp đồng cũ.
- OTP phải gắn với contract version, có TTL, cooldown, max attempts và trạng thái thu hồi.
- Ký retry không tạo nhiều Trip.
- Payment phải gắn đúng invoice/reference/version và ownership.
- Không dùng browser return URL làm bằng chứng tiền đã vào.
- Callback trùng, sai chữ ký, sai merchant, sai amount, callback muộn và callback sau hủy phải được xử lý riêng.
- Tiền dùng VND nguyên; không dùng floating-point để tính tiền.
- Idempotency-Key phải chống gửi trùng khi người dùng double-click, mạng timeout hoặc client retry.
- Không biến thao tác upload hồ sơ thành trạng thái VERIFIED nếu chưa có Specialist review.

### Test bắt buộc
- Tạo request hợp lệ/thiếu field/sai ngày/sai owner.
- Hai Customer đồng thời chọn cùng một ngựa trong khoảng thời gian giao nhau.
- Manager accept/request changes/reject; Customer gửi lại.
- Contract publish, version snapshot không bị thay đổi sau khi phát hành.
- OTP đúng/sai/hết hạn/gửi lại/vượt giới hạn/replay.
- Hai request ký đồng thời chỉ tạo đúng một Trip.
- VNPay success/failure/sai hash/sai amount/sai merchant/trùng IPN/đến muộn.
- Payment session của Customer khác không thể đọc hoặc sử dụng.
- Hủy trước ký, hủy sau khi đã có tiền, refund processing và refund evidence.
- Cost/policy thiếu, sai đơn vị hoặc sai phạm vi.

## 5.2. Flow 2 — Kiểm dịch và hồ sơ y tế

**Mục tiêu:** bảo đảm hồ sơ y tế, kiểm dịch, bảo hiểm và giấy tờ theo tuyến được Specialist thẩm định trước khi chuyến đạt điều kiện hồ sơ.

### Các phần chức năng
1. Danh sách Trip được giao cho Specialist.
2. Chi tiết hồ sơ và checklist y tế.
3. Hồ sơ Customer nộp và thao tác approve/reject.
4. Yêu cầu bổ sung giấy tờ gửi Customer.
5. Hồ sơ pháp lý công ty/đơn vị vận chuyển.
6. Insurance contract và verify insurance.
7. Quarantine booking.
8. Requirement Set theo tuyến vận chuyển.
9. Document types và veterinary regulations.
10. Ghi nhận clearance tại trạm.
11. Xác nhận Documents READY (Gate 1).
12. Audit log các quyết định thẩm định.

### Những bài toán quan trọng
- Mỗi loại hồ sơ có trạng thái, hiệu lực và điều kiện riêng.
- Phải biết hồ sơ thuộc ngựa nào, Trip nào, quốc gia/tuyến nào và ai nộp.
- Phân biệt received, pending review, approved, rejected, expired và yêu cầu bổ sung.
- Xác định bộ requirement theo tuyến và phương thức vận chuyển.
- Không cho xác nhận Documents READY khi thiếu loại giấy tờ bắt buộc hoặc giấy tờ hết hiệu lực.
- Quản lý thời gian hiệu lực của bảo hiểm, kiểm dịch và giấy chứng nhận.
- Specialist phải có quyền đúng Trip/assignment; không được sửa hồ sơ ngoài phạm vi.
- Mỗi lần approve/reject phải lưu người thực hiện, thời điểm, lý do và bằng chứng.
- Clearance tại checkpoint phải gắn đúng Trip/route checkpoint.
- Không để dữ liệu frontend tự quyết định Documents READY.

### Test bắt buộc
- Upload thiếu/sai loại file, trùng file, file quá hạn.
- Approve/reject và request additional documents.
- Role không được giao Trip truy cập endpoint.
- Requirement Set theo country/mode/route.
- Thiếu một giấy tờ bắt buộc thì Documents READY bị từ chối.
- Hồ sơ hết hạn giữa lúc chuẩn bị và ngày khởi hành.
- Lịch sử approval và audit không bị ghi đè.
- Clearance sai checkpoint/Trip hoặc submit trùng.

## 5.3. Flow 3 — Lập kế hoạch và điều phối

**Mục tiêu:** tạo phương án vận chuyển khả thi về tuyến đường, thời gian, phương tiện, tài xế, bác sĩ và nhân viên đi kèm; phê duyệt trước khởi hành.

### Các phần chức năng
1. Trip planning queue và Trip context.
2. Route draft, points, road/air legs và route versions.
3. Tính khoảng cách, thời gian, ETA và deadline.
4. Kiểm tra khả thi của xe tải chuyên dụng chở ngựa.
5. Danh sách vehicle options.
6. Phân công phương tiện, driver, co-driver, veterinarian và escort.
7. Kiểm tra khả năng trùng phân công.
8. Gửi phương án lên Manager; approve/return/withdraw/revision.
9. Xác nhận nguồn lực của Coordinator (Operations READY).
10. Gate phê duyệt khởi hành của Manager.
11. Planning history và driver reports.

### Những bài toán quan trọng
- Hành trình có thể gồm ROAD, AIR hoặc nhiều chặng kết hợp.
- Route point phải có sequence; route leg phải xác định điểm đầu/cuối, mode, thời gian và nguồn dữ liệu.
- Chặng AIR phải có sân bay đầu đi/đầu đến và thông tin hãng/chuyến bay phù hợp.
- Kiểm tra tải trọng, kích thước xe, chiều cao, chiều rộng, cầu/hầm, điều kiện đường và giao thông.
- Kiểm tra quy tắc phúc lợi ngựa, thời gian di chuyển liên tục và thời gian nghỉ theo policy được duyệt.
- ETA đến nơi phải phù hợp cam kết giao khách hoặc có lý do/decision thay đổi.
- Không được phân cùng một driver/crew/vehicle vào các nhiệm vụ xung đột thời gian.
- Phương án route phải có version; dữ liệu cũ không được ghi đè mất lịch sử.
- Submit phải dùng expectedVersion/context version để tránh ghi đè phương án cũ.
- Manager approve/return phải lưu lý do và version đã duyệt.
- Chỉ khi route, resources, documents và departure approvals đạt điều kiện thì chuyến mới sẵn sàng khởi hành.
- Không giả định vé máy bay đã booking chỉ vì route AIR đã được phê duyệt.

### Test bắt buộc
- ROAD-only, AIR-only, ROAD + AIR.
- Điểm đầu/cuối không hợp lệ, thiếu sân bay, sai thứ tự sequence.
- Xe không đủ sức chứa/tải trọng/kích thước.
- Tài xế/nhân sự/xe bị trùng lịch.
- ETA vượt deadline, route có cảnh báo welfare/traffic.
- Hai Coordinator sửa cùng version; request cũ phải bị conflict.
- Manager approve/return/withdraw; lưu history.
- Không thể READY_TO_DEPART khi thiếu documents, resources hoặc approval.
- Không được tự gán resource ngoài quyền hoặc ngoài năng lực.

## 5.4. Flow 4 — Thực hiện và cập nhật hành trình

**Mục tiêu:** ghi nhận diễn biến chuyến đi theo mốc thực tế, bảo đảm người thực hiện đúng phân công và cung cấp thông tin đáng tin cho Customer/Manager.

### Các phần chức năng
1. Driver task list và trip execution context.
2. Departure checklist và actual departure.
3. Sequential milestone completion.
4. Checkpoint/legal decision của Specialist.
5. Air handover/receive và airline notices.
6. ETA proposal của Driver/Coordinator và decision của Coordinator/Manager.
7. Health log theo từng ngựa.
8. Vet assessment và hướng dẫn tiếp tục vận chuyển.
9. Alerts trễ milestone/chăm sóc đến hạn.
10. Milestone correction request và decision.
11. Upload/download bằng chứng.
12. Customer tracking và health log view.
13. Expenses phát sinh trên chuyến.

### Những bài toán quan trọng
- Driver chỉ được thao tác trên Trip được phân công.
- Trước departure phải kiểm tra readiness thực tế, không chỉ dựa vào status hiển thị.
- Milestone phải hoàn tất theo thứ tự; không nhảy cóc milestone.
- Ghi nhận planned time, actual occurred time, recorded time, actor và note riêng biệt.
- Milestone đã hoàn tất không được sửa âm thầm; correction phải qua request/decision.
- AIR handover đầu đi và receive đầu đến phải có actor, đối tác, thời điểm và evidence.
- ETA proposal cần lý do và cấp phê duyệt theo phạm vi.
- Health log phải gắn đúng HorseID và Trip; amendment là bản bổ sung, không xóa dấu vết cũ.
- Health condition/vet assessment có thể ảnh hưởng điều kiện tiếp tục chuyến.
- Alert phải tránh tạo trùng khi worker chạy lại.
- Customer chỉ xem dữ liệu và file được phép chia sẻ.
- Chi phí phát sinh phải lưu actor, thời điểm, loại, số tiền VND và lý do.
- Theo dõi là milestone/checkpoint; không biến thành GPS continuous tracking nếu không có yêu cầu nghiệp vụ.

### Test bắt buộc
- Departure check thiếu dữ liệu/xe/người/ngựa.
- Complete đúng milestone và complete sai thứ tự.
- Hai lần submit cùng milestone hoặc submit đồng thời.
- Correction request/approve/reject và history.
- Air handover/receive thiếu evidence hoặc sai actor.
- ETA escalation lên Manager.
- Health log sai HorseID, sửa log cũ, append amendment.
- Alert trùng, alert đến hạn, acknowledge.
- File access theo role/Trip/Customer ownership.
- Customer không xem được health log/file của request khác.
- Expense validation và giới hạn quyền.

## 5.5. Flow 5 — Xử lý sự cố và chuyển tuyến cứu hộ

**Mục tiêu:** xử lý sự cố phát sinh khi chuyến đang vận hành, giảm rủi ro cho ngựa và bảo đảm phương án khôi phục được kiểm chứng trước khi áp dụng.

### Các phần chức năng
1. Report incident từ Driver/Coordinator/Specialist/Manager.
2. Incident detail, impact assessment và incident updates.
3. Coordinator accept incident.
4. Tạo các recovery tasks và giao người phụ trách.
5. Recovery context, recovery draft và validate.
6. Submit recovery plan và giữ resource nguyên tử.
7. Manager approve/return/revision.
8. Resource options cho xe/nhân sự thay thế.
9. Specialist compliance review và Vet assessment.
10. External action/partner booking evidence.
11. Apply recovery plan khi đủ điều kiện.
12. Continuation readiness, continue, resolve và reopen.
13. Customer communications/agreements.
14. Share evidence với Customer.
15. Termination proposal và phản hồi của Customer.

### Những bài toán quan trọng
- Báo sự cố phải gắn Trip, actor, thời gian, mức độ ảnh hưởng và tình trạng an toàn ban đầu.
- Chăm sóc/cấp cứu khẩn cấp không được chờ quy trình phê duyệt phương án.
- Xác định chính xác ngựa, chặng, resource và phần hành trình bị ảnh hưởng.
- Task khắc phục có thể chạy song song; phải theo dõi người nhận, progress và kết quả.
- Recovery plan phải có version và trạng thái; bản đã approve không bị ghi đè.
- Validate chỉ kiểm tra, không làm thay đổi trạng thái.
- Submit phương án phải giữ resource trong transaction để hai sự cố không cùng chiếm một xe/tài xế.
- Manager là cấp quyết định phương án theo quyền; Coordinator không tự approve phương án của mình.
- Áp dụng phương án chỉ khi có đủ bằng chứng bên ngoài/booking/nguồn lực cần thiết.
- Continue phải kiểm tra continuation readiness; không chỉ dựa vào nút bấm.
- Incident không được resolve nếu action bắt buộc còn pending hoặc chưa complete.
- Khách chỉ xem nội dung được chia sẻ; ID thuộc khách khác phải bị từ chối an toàn.
- Khi không thể tiếp tục, phải có termination proposal, phản hồi và chuyển hồ sơ sang xử lý nghĩa vụ phù hợp.
- File evidence có quyền truy cập riêng cho nội bộ và Customer.

### Test bắt buộc
- Actor không được giao Trip báo/đọc sự cố.
- Report duplicate, update history, impact assessment.
- Recovery validation không ghi trạng thái.
- Hai recovery plans cùng chọn một resource.
- Manager approve/return, revision giữ nguyên approved version cũ.
- Apply khi thiếu external action/evidence phải fail.
- Vet/compliance chưa duyệt thì không cho continue khi policy yêu cầu.
- Incident resolution khi task đang pending.
- Reopen incident và termination flow.
- Customer chỉ xem đúng request, communications và files được share.
- Retry/idempotency khi submit recovery/apply/continue.
- Emergency care action không bị chặn bởi phê duyệt phương án.

## 5.6. Flow 6 — Nghiệm thu, bàn giao và hậu mãi

**Mục tiêu:** xác nhận ngựa đã được bàn giao, xử lý số dư hợp đồng, tiếp nhận vấn đề sau bàn giao và đóng hồ sơ đúng điều kiện.

### Các phần chức năng
1. Trip handover context và pickup baseline.
2. Tạo delivery handover và revision.
3. Gửi/thu hồi OTP, xác nhận nhận ngựa hoặc từ chối nhận.
4. Tạo bản giao lại khi cần.
5. Tạo settlement draft.
6. Tính balance từ snapshot hợp đồng và payment đã xác minh.
7. Điều chỉnh, phát hành/thay final invoice.
8. Tạo payment session VNPay cho số dư.
9. Manager settle.
10. Refund processing và refund evidence verification.
11. Customer support case / complaint.
12. Manager xử lý case.
13. Customer feedback 1–5 sao.
14. Restart feedback window sau khi case/nghĩa vụ được xử lý.
15. PDF đúng revision và đóng hồ sơ.

### Vòng đời quan trọng theo tài liệu Flow 6 nguồn

- Handover: DRAFT → AWAITING_OTP → CONFIRMED.
- Khi xác nhận bàn giao: Trip COMPLETED, Request DELIVERED, Contract vẫn EFFECTIVE.
- Settlement có thể được tạo ở DRAFT ngay trong transaction xác nhận bàn giao.
- Sau khi hóa đơn và nghĩa vụ thanh toán được đáp ứng đầy đủ, Manager settle sang SETTLED.
- Case: OPEN → IN_PROGRESS → RESOLVED.
- Feedback chỉ hợp lệ trong thời gian/policy cho phép; mỗi settlement có một đánh giá.
- Chỉ đóng hồ sơ khi hết feedback window và không còn nghĩa vụ tiền/case đang mở.

### Những bài toán quan trọng
- Handover phải xác nhận tập ngựa, danh tính và revision được ký.
- OTP không được log plaintext, không dùng code mặc định và phải có cooldown/TTL/attempt limit.
- PDF phải render từ đúng revision snapshot; không dựng nội dung từ dữ liệu master đã thay đổi.
- Giá hợp đồng cuối phải lấy từ snapshot đã ký, tiền nhận phải lấy từ payment SUCCESS.
- Không coi browser return là bằng chứng thanh toán.
- Không cộng tiền hai lần do IPN retry.
- Không tất toán khi còn giao dịch cần financial review.
- Hoàn tiền cần adapter/chứng từ xác minh thật; không coi việc ghi RefundStatus là thao tác chuyển tiền.
- Case/complaint và điều chỉnh invoice phải có giới hạn số tiền, transaction và audit.
- Retry mở feedback window không được reset deadline vô hạn.
- Hồ sơ CLOSED không tự mở lại chỉ vì có yêu cầu support mới.

### Test bắt buộc
- Handover đúng/sai OTP, expired OTP, retry, resend và invalidation.
- Confirm double-submit không tạo hai handover/settlement.
- Refuse và resubmit/handover revision.
- Invoice/balance theo snapshot, deposit và adjustments.
- VNPay duplicate, invalid signature, amount mismatch, late payment.
- Settle thiếu tiền hoặc đang có financial review.
- Refund chỉ complete khi có verifier/evidence hợp lệ.
- Case open/start/resolve và feedback window.
- Feedback ngoài thời hạn hoặc gửi trùng.
- Close khi còn payment/case nghĩa vụ pending.
- PDF download đúng quyền và đúng revision.
- Customer/Manager không đọc settlement của người khác.

---

# 6. Kiến trúc dữ liệu và xử lý giao dịch

## 6.1. Database

SQL Server 2022 tiếp tục là database chính. Trước khi ORM được chốt phải có:

- ERD toàn bộ bảng và quan hệ.
- Data dictionary: tên cột, kiểu, nullable, default, constraint.
- Danh mục PK/FK/unique index/check constraint.
- Danh sách sequence, trigger, view và stored procedure.
- Danh sách enum/status và bảng policy/master data.
- Danh sách file metadata và nơi lưu binary.
- Seed data và các giả định chỉ dành cho demo/test.

## 6.2. Transaction và concurrency

Các use case cần transaction rõ ràng:

- Gửi yêu cầu và lưu các liên kết ngựa/hồ sơ.
- Phát hành hợp đồng và tạo invoice.
- Ký hợp đồng và tạo đúng một Trip.
- Ghi nhận IPN và cập nhật payment/request.
- Submit route/recovery plan và giữ resource.
- Hoàn tất milestone.
- Xác nhận handover và tạo settlement.
- Điều chỉnh invoice, settle và ghi refund evidence.

Cần nghiên cứu SQL Server transaction, isolation levels, lock, optimistic/pessimistic concurrency, deadlock và retry. Không giả định một request HTTP luôn chạy đơn độc.

## 6.3. ID, tiền và thời gian

- Không tạo ID bằng MAX(id)+1; tiếp tục dùng cơ chế sequence/default của schema nếu đó là quy tắc nguồn.
- Hỗ trợ composite key và unique constraint hiện có.
- Tiền VND phải lưu chính xác, không dùng JavaScript floating-point cho phép cộng/trừ tiền.
- Quy ước UTC cho timestamp lưu trữ; chỉ chuyển timezone khi hiển thị.
- Phân biệt planned time, actual occurred time, recorded time và thời điểm nhận callback.
- Date-only (ngày bắt đầu/kết thúc) phải tách khỏi timestamp UTC.
- Các phép tính khoảng ngày, hạn passport, deadline và feedback window phải có test biên.

## 6.4. Idempotency và audit

Các thao tác có thể bị retry phải xác định idempotency strategy: tạo request, ký OTP, payment IPN, submit/approve route, milestone, incident recovery, handover, settlement và feedback.

Không chỉ dùng bộ nhớ RAM làm nguồn duy nhất cho idempotency/rate-limit nếu hệ thống có thể restart hoặc chạy nhiều instance. Trước triển khai phải quyết định lưu key/kết quả ở database hoặc cơ chế chia sẻ có độ bền phù hợp.

Audit trail cần ghi ai đã làm gì, trên tài nguyên nào, trước/sau trạng thái ra sao, lúc nào và lý do gì. Audit không thay thế log kỹ thuật; hai loại phục vụ hai mục đích khác nhau.

---

# 7. Các adapter và tích hợp bên ngoài

| Tích hợp | Cần xây dựng | Bài toán phải giải quyết |
|---|---|---|
| Google OAuth | Auth adapter và account linking | Redirect URI, state/nonce, email verified, account trùng và role nội bộ |
| VNPay | Payment provider adapter | HMACSHA512, amount, merchant, reference, IPN, callback lặp/muộn, đối soát |
| SMTP | Email provider adapter | Gửi OTP, retry, timeout, template, không log secret/OTP |
| Geoapify | Geocoding, city boundary và routing adapter | Country/city boundary, tọa độ, provider error, quota và API key |
| Leaflet | React map component | Marker, route polyline, checkpoint, incident pin, loading/error |
| File storage | Private upload/download adapter | MIME signature, size, ownership, access, hash, retention và backup |
| LibreOffice | PDF renderer cho Flow 6 | Unicode font, timeout, file tạm, lỗi render và xác minh output |
| Notification | In-app/email notification service | Không gửi trùng, retry, read/unread, liên kết đúng role/resource |

**VNPay:** tài liệu nguồn mô tả IPN là căn cứ cập nhật trạng thái giao dịch. Cần kiểm tra chữ ký trước khi xử lý, kiểm tra merchant/amount/reference/status, chống ghi nhận trùng và lưu bằng chứng callback. Tài liệu VNPay hiện nêu HMACSHA512 trong các luồng checksum; phải dùng đúng đặc tả của loại API đang tích hợp, không tự suy từ một sản phẩm VNPay khác.

**Geoapify:** tài liệu CityScope nguồn yêu cầu cityId và kiểm tra tọa độ thuộc administrative boundary. Không có boundary thì không xác nhận địa chỉ thành công; không fallback tìm kiếm cả nước. Mapbox có thể dùng cho preview nếu phù hợp, nhưng không thay thế bước xác minh boundary theo đặc tả nguồn.

**PDF:** hợp đồng Flow 1 được xem trên web theo ghi chú README nguồn. PDF cần chú ý ở Flow 6: render biên bản bàn giao đúng revision.

---

# 8. Các build cần có

Không chỉ có một lệnh build chung. Cần tách artifact và quality gate theo từng phần.

## 8.1. Frontend build

Cần hoàn thành:
- Install dependency từ lockfile.
- Lint và typecheck.
- Unit/component test.
- Build React production bundle.
- Kiểm tra environment variable và API base URL.
- Kiểm tra router fallback khi deploy SPA.
- Kiểm tra bundle không chứa secret server-side.
- Lưu artifact build để preview/deploy.

Artifact mục tiêu: frontend static bundle (thư mục build của Vite).

## 8.2. Backend build

Cần hoàn thành:
- Install dependency từ lockfile.
- Lint và TypeScript typecheck.
- Unit tests và integration tests.
- Build TypeScript sang JavaScript.
- Kiểm tra module wiring/Dependency Injection.
- Generate/publish OpenAPI specification.
- Kiểm tra cấu hình environment và startup.
- Kiểm tra production mode không dùng dev dependency.

Artifact mục tiêu: backend distribution/build output và Docker image.

## 8.3. API contract build

Cần có:
- OpenAPI spec cho từng Flow.
- Schema validation cho request/response.
- Endpoint coverage report.
- Kiểm tra role/security declaration.
- Contract drift test giữa frontend client và backend.
- Changelog khi endpoint, field, enum hoặc status thay đổi.

Không được merge API breaking change nếu chưa cập nhật frontend và tài liệu liên quan.

## 8.4. Database build / test database

Cần có:
- Một database local/test biệt lập.
- Script tạo schema có review.
- Seed data chỉ dành cho test/demo.
- Script backup/restore.
- Bộ kiểm tra schema drift.
- Test transaction/constraint/sequence.
- Kế hoạch migration/rollback nếu schema thật sự cần thay đổi.

Không chạy file reset database nguồn trên database đang hoạt động. Không bật ORM auto-sync.

## 8.5. Container build

Cần đóng gói:
- Frontend container hoặc static assets được Nginx phục vụ.
- Backend container.
- Reverse proxy/HTTPS configuration.
- Cấu hình health/readiness.
- Runtime environment và secret injection.
- File storage volume hoặc object storage.
- Không bake .env hoặc secret vào image.

Docker Compose phục vụ local integration và staging nhỏ; production phải có backup, log, health check và rollback.

## 8.6. CI/CD build pipeline

~~~text
Developer Push / Pull Request
            |
            v
     Install Dependencies
            |
            v
      Lint + Typecheck
            |
            v
 Frontend Unit Tests + Backend Unit Tests
            |
            v
 SQL Integration Tests + API Contract Tests
            |
            v
       Security / Dependency Scan
            |
            v
       Frontend + Backend Build
            |
            v
        Docker Image Build
            |
            v
       Staging Deployment
            |
            v
    Smoke Test / E2E Critical Flow
            |
      Manual Release Approval
            |
            v
       Production Deployment
            |
            v
       Health Check / Monitor
            |
       Rollback if unhealthy
~~~

Pipeline không được bỏ qua test vì build đã thành công. Deploy database phải là bước riêng có backup, review và kế hoạch rollback.

---

# 9. Bộ test bắt buộc

## 9.1. Unit tests

Kiểm thử logic độc lập, không gọi SQL/SMTP/VNPay thật:
- State transition cho request, contract, trip, route, milestone, incident, handover và settlement.
- Role/permission policy.
- Date range, deadline, expiry và timezone.
- Money calculation và invoice balance.
- Horse availability.
- Route validation và resource collision.
- OTP TTL/attempt/cooldown.
- Idempotency behavior.
- Alert/feedback deadline calculations.
- Mapper FromWire/ToWire ở frontend.

## 9.2. Integration tests

Dùng database test riêng, không dùng database cá nhân có dữ liệu thật:
- Repository/ORM mapping với SQL Server.
- Foreign key, unique key, sequence và trigger.
- Transaction commit/rollback.
- Concurrent updates và transaction isolation.
- Multi-step workflow tạo request/contract/payment/trip.
- File metadata và private file access.
- Worker retry, notification retry và idempotency persistence.

## 9.3. API contract tests

Với mỗi endpoint cần kiểm:
- HTTP method/path.
- Auth required và role/permission.
- Request required/optional fields.
- Unknown fields.
- Type, enum, date, numeric range và file constraints.
- Success response và error response.
- Status code.
- Pagination/filter/sort nếu endpoint có.
- Contract tương thích với React client.

## 9.4. End-to-end tests

Tối thiểu phải có một kịch bản liên tục cho mỗi flow:

| E2E | Kịch bản |
|---|---|
| Flow 1 | Customer tạo request → Manager duyệt → phát hành contract → Customer OTP sign → VNPay test deposit xác minh → Trip được tạo |
| Flow 2 | Specialist nhận Trip → kiểm tra hồ sơ → request bổ sung/approve → insurance/quarantine/clearance → Documents READY |
| Flow 3 | Coordinator tạo route và assignment → validate → Manager approve → xác nhận readiness/departure |
| Flow 4 | Driver departure → milestone tuần tự → health log → ETA update → Customer xem tracking |
| Flow 5 | Driver báo sự cố → Coordinator nhận → tạo recovery → Manager approve → apply bằng chứng → xác nhận tiếp tục |
| Flow 6 | Bàn giao OTP → tạo settlement → invoice → thanh toán số dư → settle → feedback/case → close |

Không được chỉ test giao diện bằng mock API rồi kết luận nghiệp vụ backend chạy đúng.

## 9.5. Security tests

- BOLA/IDOR: đổi ID request/trip/horse/payment/file của người khác.
- Role escalation: Customer gọi API Manager/Coordinator/Specialist.
- JWT invalid/expired/revoked; refresh token rotation nếu dùng.
- OTP brute force, replay và resend spam.
- VNPay fake signature, amount mismatch, reference mismatch, duplicate IPN.
- SQL injection và parameter handling.
- Upload file giả MIME, file quá lớn, path traversal và unauthorized download.
- CORS, CSRF nếu dùng cookie auth, rate limit và security headers.
- Secret scan, dependency vulnerability scan.
- Không để access token, OTP, password, payment secret hoặc PII trong log.

## 9.6. Concurrency / reliability tests

Những bài toán này quan trọng hơn việc chỉ test happy path:
- Hai Customer đồng thời đặt cùng Horse.
- Hai Coordinator đồng thời phân cùng Vehicle/Driver.
- Double-click ký hợp đồng.
- VNPay gửi IPN nhiều lần hoặc callback đến sai thứ tự.
- Hai người cùng approve/reject một version.
- Hai incident cùng reserve một resource.
- Worker restart giữa lúc xử lý.
- SMTP timeout sau khi transaction đã/ chưa commit.
- SQL deadlock, transient failure, retry và rollback.
- Upload thành công nhưng database transaction thất bại.
- Deployment mới chạy trong khi worker cũ vẫn còn task.

## 9.7. Performance và smoke tests

- Load test API list/detail/search và các endpoint upload/download.
- Kiểm tra query chậm và N+1.
- Kiểm tra connection pool và giới hạn đồng thời.
- Smoke test health endpoint, login, role access, database, file storage và API chính.
- E2E smoke sau staging deploy.
- Backup/restore rehearsal và rollback rehearsal.

K6 có thể dùng cho load test ở giai đoạn cần đo tải; không bắt buộc phải đưa vào ngay khi chưa có baseline.

---

# 10. Công cụ cần chuẩn bị

## 10.1. Máy phát triển

| Công cụ | Mục đích |
|---|---|
| Node.js 26 LTS | Chạy backend và frontend tooling |
| npm (hoặc một package manager thống nhất toàn nhóm) | Dependency và lockfile |
| VS Code | TypeScript, React, NestJS, SQL và Git |
| Git | Branch, commit, merge và review |
| GitHub | Repository, Issues, Pull Requests và Actions |
| SQL Server 2022 Developer/Express | Database local/test |
| SQL Server Management Studio (SSMS) | Query, schema inspection, backup/restore |
| Docker Desktop + WSL2 | Build image và chạy integration services |
| Postman hoặc Bruno | Manual API test |
| Swagger UI / OpenAPI tooling | Xem và kiểm tra API contract |
| Playwright browsers | Browser E2E |
| Figma hoặc công cụ diagram tương đương | UI flow, ERD, architecture và workflow diagram |

## 10.2. Tài khoản / môi trường tích hợp

Cần chuẩn bị trước khi làm tính năng tương ứng:
- VNPay Sandbox merchant và tài liệu API.
- Geoapify API key/plan và hiểu giới hạn request.
- Google OAuth Client ID, redirect URI và authorized origins.
- SMTP test account hoặc Mailpit local.
- Private storage bucket/volume cho file thử nghiệm.
- Domain/HTTPS tunnel để VNPay gọi được IPN trong sandbox.

Không cần bật tất cả tích hợp để làm module nền; nhưng phải có mock adapter rõ ràng và test contract riêng, không được để mock đi vào production.

## 10.3. Công cụ vận hành

- Docker Compose cho local/staging.
- GitHub Actions cho CI và deploy automation.
- Linux server/VPS cho triển khai thử.
- Nginx reverse proxy và HTTPS.
- Log tập trung, health endpoint và alert.
- Backup database định kỳ và thử restore.
- Container registry để lưu image đã build.

Kubernetes, service mesh và microservices không phải điều kiện bắt buộc của SWP391. Chỉ nghiên cứu sau khi ứng dụng modular monolith chạy ổn và có yêu cầu thực tế.

---

# 11. Cần tìm hiểu gì trước khi bắt đầu code?

Đây là checklist nghiên cứu bắt buộc. Không nên mở IDE và tạo controller ngay khi chưa hiểu những phần này.

## 11.1. Nghiệp vụ và phân tích hệ thống

- Đọc mô tả tổng quan và sáu flow.
- Vẽ Use Case Diagram theo sáu role.
- Vẽ BPMN/activity diagram cho happy path và exception path.
- Lập state machine cho Request, Contract, Trip, Route, Milestone, Incident, Handover, Settlement.
- Lập ma trận Role × Resource × Action.
- Lập business glossary: Request, Trip, Route Segment, Checkpoint, Requirement Set, Settlement, Invoice, IPN, Revision...
- Xác định input/output, điều kiện trước/sau và lỗi nghiệp vụ của từng use case.
- Phân tích các điểm handoff giữa Flow 1–6.

**Đầu ra cần có:** Business Flow Diagram, Use Case, State Transition Table, Permission Matrix và Requirement Traceability Matrix.

## 11.2. Node.js và TypeScript

Cần nắm:
- Event loop, Promise, async/await và error propagation.
- Module ESM, dependency management và lockfile.
- TypeScript strict mode, generics, interfaces, discriminated unions.
- DTO, validation và serialization.
- Stream và xử lý file lớn.
- Graceful shutdown, signal và process lifecycle.
- Concurrency trong Node.js và cách tránh race condition ở database.
- Debugging, profiling và memory leak basics.

## 11.3. NestJS và Clean Architecture

Cần tìm hiểu:
- Module, Controller, Provider, Dependency Injection.
- Middleware, Guard, Pipe, Interceptor và Exception Filter.
- Authentication Guard và Role/Permission Guard.
- Module boundary và dependency direction.
- Use Case/Application Service.
- Repository/Port/Adapter.
- Transaction scope và dependency injection trong test.
- Background task, scheduler và worker.
- OpenAPI/Swagger generation.

Cần hiểu tại sao controller không được chứa business rule và tại sao Domain/Application không phụ thuộc trực tiếp framework.

## 11.4. SQL Server và ORM

Đây là phần phải làm POC trước khi chuyển entity:
- SQL Server schema, PK/FK, composite key và unique index.
- Sequence, default constraint, trigger và transaction.
- Isolation level, lock, deadlock và optimistic/pessimistic concurrency.
- Decimal/VND và datetime/date-only.
- Parameterized query và execution plan.
- Connection pool và transaction lifecycle.
- Cách ORM map các kiểu dữ liệu SQL Server.
- Schema introspection và migration generation.
- Backup/restore và tạo database test riêng.

**POC bắt buộc:** kết nối Node.js → đọc schema → insert/update → transaction rollback → kiểm tra sequence/default/trigger → test hai transaction đồng thời → chạy lại schema diff và xác nhận không có thao tác phá schema.

## 11.5. Authentication, payment và integration security

- JWT, refresh token, session và logout/revocation.
- Google OAuth authorization code flow, state và redirect URI.
- Password hashing và reset password.
- OTP lifecycle: generate, hash, TTL, resend, attempts, invalidation.
- HMACSHA512, checksum canonicalization và constant-time comparison.
- VNPay Return URL khác IPN như thế nào.
- Idempotency, replay attack và duplicate callback.
- SMTP timeout/retry và email delivery.
- Webhook public endpoint và allowlist/verification strategy.

## 11.6. Mapping và địa lý

- Coordinate system, latitude/longitude.
- Geocoding khác routing như thế nào.
- Administrative polygon và point-in-polygon.
- City-scoped search.
- Route legs ROAD/AIR và ETA.
- Provider quota, timeout, fallback và cache.
- Quy tắc không suy diễn điểm thực tế từ free text.

## 11.7. File và tài liệu

- MIME sniffing và signature validation.
- Upload/download stream.
- Private storage và authorization theo owner/resource.
- File hash, duplicate upload và retention.
- PDF rendering, Unicode fonts và timeout.
- Không trả path nội bộ hoặc URL file không kiểm quyền.

## 11.8. Testing và DevOps

- Test pyramid, test isolation và fixture.
- Unit vs integration vs E2E.
- API contract testing.
- Database test isolation, seed/reset và parallel tests.
- Docker multi-stage build, volume, network và secret.
- GitHub Actions, artifact, registry và deployment.
- Linux process/service, Nginx, HTTPS, firewall.
- Log, health check, backup, restore và rollback.

---

# 12. POC bắt buộc trước khi triển khai thật

Không code cả sáu flow cùng lúc. Làm những POC nhỏ để xác minh stack và rủi ro trước.

| POC | Nội dung | Điều kiện đạt |
|---|---|---|
| POC-01 Node/SQL Server | NestJS connect SQL Server, read/write một bảng test | Kết nối, transaction, lỗi và shutdown rõ ràng |
| POC-02 ORM mapping | Map table/key/sequence/trigger/decimal/datetime | Không làm sai dữ liệu hoặc sinh schema diff phá hủy |
| POC-03 Auth/RBAC | Login, JWT, role guard và ownership guard | Role sai và owner sai đều bị chặn ở backend |
| POC-04 OpenAPI | Tạo một endpoint và so contract | React client và API không lệch schema |
| POC-05 VNPay | Tạo sandbox session và nhận IPN test | Sai signature/amount/merchant và IPN lặp không ghi Paid |
| POC-06 Email OTP | SMTP test, gửi và xác thực OTP | TTL/resend/attempt/invalidation có test |
| POC-07 Geoapify | City search, boundary check và route | Không xác nhận sai country/city hoặc thiếu boundary |
| POC-08 File storage | Upload/private download | Không truy cập chéo owner, kiểm size/type/hash |
| POC-09 PDF Flow 6 | Render revision thành PDF trên Linux | Unicode đúng, file đúng revision, timeout/error rõ |
| POC-10 Container/CI | Build Docker và pipeline test | Fresh checkout có thể build/test lặp lại |

Chỉ sau khi POC-01, 02, 03 và 04 đạt mới bắt đầu mở rộng module nghiệp vụ. POC tích hợp ngoài có thể triển khai song song theo thứ tự ưu tiên.

---

# 13. Kế hoạch triển khai theo phase

| Phase | Phạm vi | Kết quả phải bàn giao |
|---|---|---|
| 0 — Discovery | Rà soát source, nghiệp vụ, ERD, API, roles, schema | Requirement pack, ERD, endpoint inventory, state diagram, risk register |
| 1 — Technical POC | Node, NestJS, SQL Server, ORM, auth, OpenAPI | Báo cáo POC và quyết định stack |
| 2 — Foundation | NestJS module skeleton, React API client, config, error model, logging | Backend/frontend có thể chạy, health check, CI tối thiểu |
| 3 — Shared modules | Identity, RBAC, email, file, payment adapter, audit | Shared capability có unit/integration test |
| 4 — Flow 1 | Request, review, contract, OTP, deposit, Trip creation | E2E Flow 1 |
| 5 — Flow 2 + Flow 3 | Documents/compliance và route/resources/planning | E2E readiness và planning approval |
| 6 — Flow 4 | Milestones, ETA, health, evidence, expense | E2E trip execution |
| 7 — Flow 5 | Incident, tasks, recovery, continue/termination | E2E incident recovery |
| 8 — Flow 6 | Handover, invoice, settlement, case, feedback, closure | E2E handover-to-closure |
| 9 — Hardening | Security, concurrency, performance, backup/restore | Test report và operational runbook |
| 10 — Release | Production build, deploy, smoke, documentation | Release candidate và demo/report môn học |

Flow nào có shared dependency thì phải thống nhất contract và schema trước; không để các nhóm tự tạo bảng/endpoint trùng nhau.

---

# 14. Definition of Done

Một nghiệp vụ chỉ được xem là hoàn thành khi:

- Có requirement/use case và actor rõ ràng.
- Có state transition và permission rule.
- Có API contract được cập nhật.
- Có domain/application implementation đúng layer.
- Có database constraint/transaction cần thiết.
- Có unit test cho business rules.
- Có integration test với SQL Server khi liên quan dữ liệu.
- Có API/contract test.
- Có E2E test cho hành trình quan trọng.
- Có negative test cho role, owner, invalid state và duplicate request.
- Có log/audit phù hợp.
- Có tài liệu cách chạy và cách kiểm thử.
- CI pass; Docker build pass nếu phần đó được đóng gói.
- Không có secret hoặc dữ liệu riêng tư trong Git.

Build thành công không đồng nghĩa nghiệp vụ đúng. Test happy path không đồng nghĩa đã xử lý đầy đủ lỗi và concurrency.

---

# 15. Tài liệu cần đọc

## 15.1. Tài liệu dự án nguồn

- [Repository Racehorse Transport System](https://github.com/maidinhquan/Racehorse-Transport-System)
- [README tổng quan sáu Flow](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/README.md)
- [Backend Coding Rules hiện tại](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/CODING_RULES.md)
- [Frontend Coding Rules hiện tại](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/CODING_RULES.md)
- [Flow 1 — Backend nghiệp vụ](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/README.md)
- [Flow 1 — City Scope](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/Application/Flow1/CityScope.md)
- [Flow 6 — Backend nghiệp vụ](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/docs/Flow6/README.md)
- [Database README](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/backend/database/README.md)
- [SQL Server schema + sample data](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/HorseTransportDB/HorseTransportDB.sql)
- [Flow 1 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow1.openapi.json)
- [Flow 2 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow2.openapi.json)
- [Flow 3 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow3.openapi.json)
- [Flow 4 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow4.openapi.json)
- [Flow 5 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow5.openapi.json)
- [Flow 6 OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/flow6.openapi.json)
- [Operations OpenAPI](https://github.com/maidinhquan/Racehorse-Transport-System/blob/main/frontend/src/contracts/operations.openapi.json)

## 15.2. Tài liệu công nghệ chính thức

- [Node.js Release Schedule](https://github.com/nodejs/Release) — chọn nhánh LTS và vòng đời hỗ trợ.
- [NestJS Documentation](https://docs.nestjs.com/) — module, DI, guards, pipes, validation, database, testing, queue, logging và security.
- [TypeORM — Microsoft SQL Server Driver](https://typeorm.io/docs/drivers/microsoft-sqlserver/) — driver, connection options, pool và transaction.
- [Microsoft Node.js Driver for SQL Server](https://learn.microsoft.com/en-us/sql/connect/node-js/node-js-driver-for-sql-server) — TDS/Tedious và kết nối SQL Server.
- [React Documentation](https://react.dev/) — React 19 và component model.
- [Vite Documentation](https://vite.dev/guide/) — dev server và production build.
- [Playwright Documentation](https://playwright.dev/docs/intro) — browser E2E, report và CI.
- [VNPay API Documentation](https://sandbox.vnpayment.vn/apis/docs/thanh-toan-pay/pay.html) — payment session, checksum, Return và IPN.
- [Geoapify Documentation](https://apidocs.geoapify.com/) — geocoding, routing và boundaries.

---

# 16. Những quyết định chưa được phép tự ý chốt

Trước khi code thật, nhóm phải thống nhất bằng ADR (Architecture Decision Record):

1. TypeORM hay Prisma: quyết định sau POC SQL Server.
2. Access/refresh token lưu ở đâu, cookie hay bearer, logout/revocation hoạt động ra sao.
3. Có dùng Redis/BullMQ hay worker database-backed; không thêm chỉ vì muốn nhiều công nghệ.
4. Lưu file local hay object storage; quy định retention/backup.
5. Cấu hình VNPay Sandbox, callback public và cách test.
6. Geoapify key/quota/provider fallback.
7. Bộ policy nào lấy từ database; ai được thay đổi policy.
8. Cơ chế audit/idempotency bền vững và chống duplicate.
9. Deployment target, domain, TLS, database network và backup schedule.
10. Quy trình migration schema và rollback.
11. Ma trận role/permission cuối cùng và người duyệt các hành động nhạy cảm.
12. Phạm vi tính năng nào bắt buộc cho bản nộp SWP391 và phần nào là stretch goal.

**Nguyên tắc cuối:** README này là bản định hướng kỹ thuật và nghiệp vụ. Nó không có nghĩa là mọi thành phần đã được triển khai. Mỗi quyết định phải được chứng minh bằng tài liệu, POC, test hoặc phê duyệt của nhóm trước khi đưa vào code.
