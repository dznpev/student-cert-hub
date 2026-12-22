# Đánh giá Design System — StudentCertHub / HUTECH

> **Người đánh giá:** GPT-6.3 Astra (design-system reviewer), phiên `ses_d6322a62affedZdG5RlD6mR3s9`
> **Ngày:** 22/12/2026
> **Phạm vi:** `DESIGN.md` (đối tượng chính), `README.md`, đối chiếu mã nguồn `client/`
> **Định hướng:** Institutional Modern — cổng dịch vụ đại học hiện đại, rõ ràng, đáng tin cậy

---

## 1. Kết luận

**Điểm tổng thể: 4,8/10.**

Nền tảng nhận diện đi đúng hướng (Noto Sans, xanh HUTECH `#00529C`, ưu tiên nội dung), nhưng hệ token thiếu nhất quán, có cặp màu không đạt WCAG AA và chưa đủ quy chuẩn cho một ứng dụng quản trị nhiều dữ liệu.

Frontend thực tế đã đi xa hơn `DESIGN.md` (có light/dark, màu trạng thái, script kiểm tra tương phản 66/66 PASS), nhưng lại đang mang chính những dấu hiệu "AI-look" mà dự án cần tránh. Ưu tiên số một là **đồng bộ hai nguồn này**.

| Hạng mục | Điểm | Nhận xét |
|---|---:|---|
| Typography | 5,5 | Font phù hợp; thang chữ gãy, nhiều cỡ quá nhỏ |
| Spacing & Layout | 3,5 | Thiếu hệ lưới, thiếu bậc khoảng cách lớn, thiếu quy chuẩn responsive |
| Color | 4,0 | Xanh thương hiệu tốt nhưng trộn token sáng/tối |
| Component coverage | 2,0 | Yêu cầu viết spec component nhưng chưa có spec nào |
| Accessibility | 4,5 | Đặt mục tiêu AA nhưng thiếu tiêu chí nghiệm thu |
| Độ chín thị giác / tránh AI-look | 6,5 | Hướng đúng; radius/shadow/gradient kéo ngược |
| Phù hợp đối tượng | 5,5 | Chưa giải quyết người lớn tuổi, bảng dày, mobile |
| **Trung bình** | **4,8** | **Cần chuẩn hóa trước khi mở rộng giao diện** |

Điểm số đánh giá **mức hoàn thiện của tài liệu thiết kế**, dựa trên đọc mã nguồn và tính toán tương phản; chưa có kiểm thử trực quan trên thiết bị thật hay khảo sát người dùng.

### 1.1 Điểm đã tốt — giữ nguyên

| Bằng chứng | Đánh giá |
|---|---|
| `DESIGN.md:25` — `structured, tokenized, content-first` | Đúng tinh thần phần mềm quản trị đại học |
| `DESIGN.md:27` — `Noto Sans` | Hợp tiếng Việt, chuyên nghiệp, trung tính |
| `DESIGN.md:27` — `14px / 21px` | Tỷ lệ 1,5 tốt cho dữ liệu bảng |
| `DESIGN.md:31` — `#00529c` | Xanh thương hiệu, tương phản 7,82:1 với trắng |
| `DESIGN.md:31` — `#0f172a`, `#556274` | Hai màu chữ tốt trên nền sáng |
| `DESIGN.md:41–47` — WCAG 2.2 AA, keyboard-first, focus-visible | Mục tiêu đúng, cần thêm tiêu chí kiểm thử |
| `DESIGN.md:59–67` — token ngữ nghĩa, đủ trạng thái, responsive | Giữ thành yêu cầu bắt buộc |
| `DESIGN.md:73–79` — chống tương phản thấp, ngoại lệ tùy tiện | Hữu ích khi nhiều người cùng làm frontend |

### 1.2 Phát hiện quan trọng: tài liệu và code lệch nhau

Frontend thực tế: **React 19 + Vite 8 + Bootstrap 5.3.8 + Chart.js 4.6.1**, không dùng Tailwind. Token sống ở `client/src/tokens/index.css`, quy chuẩn component ở `client/src/tokens/components.css`, dark mode do `ThemeProvider.jsx` điều khiển.

| Thuộc tính | `DESIGN.md` | Frontend thực tế |
|---|---|---|
| Font | Noto Sans | Noto Sans + Be Vietnam Pro |
| Chữ nhỏ nhất | 10,5px | **9,5px** |
| Spacing lớn nhất | 14px | 34px |
| Chữ phụ | `#c3d4e6` | `#4a5768` (light) |
| Nền trang | `#000000` | gradient sáng `#f7fafd → #e9eef5` |
| Dark mode | Chưa tách hệ token | `data-bs-theme="dark"` |
| Màu trạng thái | Thiếu | Đủ success/warning/danger/info |
| Radius dialog | Chưa rõ | 20px |
| Shadow dialog | Chưa có | `0 24px 70px #0c15245c` |
| Kiểm tra tương phản | Yêu cầu chung | Script tự động 66/66 PASS |

**Hard-code còn lại cần xử lý:**

| File | Bằng chứng | Khuyến nghị |
|---|---|---|
| `tokens/components.css:566` | `padding: 3px 9px` | Đưa về token `4px 10px` |
| `tokens/components.css:918` | `--template-outline: #2f5fc4` | Giữ (ngoại lệ §6.11) nhưng đặt tên rõ |
| `DashboardPage.jsx:100` | `600 14px "Be Vietnam Pro"` | Đọc font từ biến CSS dùng chung |
| `DashboardPage.jsx:152` | `font: { size: 14 }` | Dùng token chart |
| `CertificateTemplateImage.jsx:200,262` | `#172235`, `Arial` | Tách thành mặc định của mẫu chứng nhận |
| `tokens/index.css:87–88` | `--ws-chip-bg` khai báo hai lần | Xoá khai báo trùng |

Màu và font của **nội dung PDF chứng nhận** nên quản lý riêng: đó là dữ liệu của mẫu in, không phải giao diện ứng dụng.

---

## 2. Vấn đề nghiêm trọng (P0)

### P0.1 Token màu tạo ra nội dung gần như không đọc được

`DESIGN.md:31`:

```text
color.text.primary     = #0f172a
color.text.secondary   = #c3d4e6
color.text.tertiary    = #556274
color.text.inverse     = #b6c2d1
color.surface.base     = #000000
color.surface.muted    = #ffffff
color.surface.raised   = #0c1524
color.surface.strong   = #00529c
```

Đo theo công thức tương phản WCAG:

| Chữ | Nền | Tương phản | AA |
|---|---|---:|---|
| `#0f172a` | `#ffffff` | 17,85:1 | ✅ |
| `#556274` | `#ffffff` | 6,20:1 | ✅ |
| `#c3d4e6` | `#ffffff` | **1,51:1** | ❌ |
| `#b6c2d1` | `#ffffff` | **1,81:1** | ❌ |
| `#0f172a` | `#000000` | **1,18:1** | ❌ |
| `#0f172a` | `#0c1524` | **1,02:1** | ❌ |
| `#b6c2d1` | `#00529c` | **4,33:1** | ❌ |
| `#ffffff` | `#00529c` | 7,82:1 | ✅ |

**Hậu quả:** thông tin phụ (MSSV, lớp, email, thời gian) quá nhạt; chữ trong card tối biến mất; nút xanh dùng `text.inverse` trượt AA ở 14px.

**Cách sửa:** tách hai bộ token độc lập (xem §4). Giữ `#00529C` làm xanh nhận diện. Không dùng `#000000` làm nền mặc định — người dùng đại học làm việc trong môi trường sáng; nền xám trung tính rất nhạt + card trắng phù hợp hơn.

### P0.2 Chữ 9,5–10,5px quá nhỏ cho thông tin nghiệp vụ

`DESIGN.md:29` (`xs=10.5px`) và `client/src/tokens/index.css:124–130` (`--ws-t-badge: 9.5px`, `--ws-t-rail: 10.5px`), dùng thật tại `components.css:391,472,571,630,639,1247,1279,1352`.

**Hậu quả:** cán bộ 45–60 tuổi khó đọc trạng thái/badge; chữ có dấu phức tạp ("Đã thu hồi", "Chờ phê duyệt") mất độ rõ; người dùng phải zoom trình duyệt; giao diện giống công cụ kỹ thuật nội bộ hơn cổng dịch vụ đại học.

| Vai trò | Hiện tại | Đề xuất |
|---|---:|---:|
| Badge | 9,5px | **13/18** |
| Nhãn thanh điều hướng | 10,5px | **14/20** |
| Chip | 11,5px | **13/18** |
| Chú thích | 12,5px | **13/20** |
| Nội dung card | 13,5px | **15/24** |
| Nội dung chính | 14px | **16/24** |
| Dữ liệu bảng | 14px | **14/21** |
| Input | chưa thống nhất | **16/24** |

Quy tắc: **12px** sàn cho caption; **13px** sàn cho badge/trạng thái; **14px** sàn cho dữ liệu đọc thường xuyên; **16px** mặc định cho nội dung, form, trang sinh viên.

### P0.3 Thiếu đặc tả trạng thái nghiệp vụ

`DESIGN.md:61,89` yêu cầu đủ trạng thái nhưng không định nghĩa. Hệ thống có **hai vòng đời độc lập** (`README.md:165–169,185–186`).

**Trạng thái duyệt tham gia**

| Mã | Nhãn | Chữ | Nền | Icon |
|---|---|---|---|---|
| Pending | Chờ duyệt | `#B45309` | `#FFFBEB` | đồng hồ |
| Approved | Đã duyệt | `#15803D` | `#ECFDF3` | dấu kiểm |
| Rejected | Từ chối | `#B53C0B` | `#FEF2F0` | dấu X |

**Trạng thái chứng nhận**

| Mã | Nhãn | Chữ | Nền | Icon |
|---|---|---|---|---|
| Generating | Đang tạo | `#00529C` | `#E6F0F9` | tiến trình |
| Issued | Đang hiệu lực | `#15803D` | `#ECFDF3` | chứng nhận |
| Failed | Tạo thất bại | `#B53C0B` | `#FEF2F0` | cảnh báo |
| Revoked | Đã thu hồi | `#B53C0B` | `#FEF2F0` | cấm |

`client/src/certificateStatuses.js:5` đang dùng `tone: 'mute'` cho trạng thái thu hồi — màu trung tính khiến người dùng hiểu đây chỉ là hồ sơ cũ. Trên trang xác minh công khai, **thu hồi phải đọc được ngay là cảnh báo**.

**Quy chuẩn badge:** `13px/500`, line-height 18, padding 4×8, min-height 26, radius 6, icon 16.

Không gộp hai cột trạng thái thành một cột "Trạng thái".

### P0.4 Chưa có quy chuẩn chống thao tác nhầm

`DESIGN.md:63–67,77–79` dừng ở nguyên tắc; `README.md:168–169` yêu cầu lý do thu hồi + audit log.

**Duyệt hàng loạt:** thanh hành động ≥64px; hiển thị "Đã chọn 25/168 sinh viên"; phân biệt "chọn trang này" với "chọn tất cả kết quả"; nút ghi `Duyệt 25 sinh viên`; sau thao tác báo thành công/thất bại + link xem lỗi.

**Thu hồi chứng nhận:** dialog ≤520px, padding 24; tiêu đề 20/28/600; hiện mã chứng nhận, họ tên, tên hoạt động; textarea lý do ≥112px bắt buộc; nút đỏ `Thu hồi chứng nhận`; focus mặc định vào huỷ/nhập lý do; **không tự đóng khi API lỗi**.

---

## 3. Vấn đề P1 / P2

### P1.1 Thang typography gãy

```text
xs 10.5 · sm 12 · md 13.5 · base 14 · lg 14 · xl 16 · 2xl 25
```

| Chuyển | Tỷ lệ | Đánh giá |
|---|---:|---|
| 13,5 → 14 | 3,7% | không tạo phân cấp |
| 14 → 14 | 0% | trùng vai trò |
| 16 → 25 | **56,3%** | bước nhảy quá lớn |

Thiếu 18/20/24/30/36 → dev tự đặt cỡ cho tiêu đề trang, tiêu đề card, dialog, KPI.

**Font:** giữ Noto Sans (hỗ trợ tiếng Việt đầy đủ, rõ, trung tính). Frontend đã tải thêm Be Vietnam Pro cho heading/KPI — tổ hợp phù hợp sản phẩm đại học Việt Nam.

**Thang đề xuất:**

| Vai trò | Font | Size/Line | Weight | Tracking |
|---|---|---:|---:|---:|
| Display | Be Vietnam Pro | 36/48 | 700 | -0,02em |
| H1 | Be Vietnam Pro | 30/40 | 700 | -0,015em |
| H2 | Be Vietnam Pro | 24/32 | 600 | -0,01em |
| H3 | Be Vietnam Pro | 20/28 | 600 | -0,005em |
| H4 | Be Vietnam Pro | 18/26 | 600 | 0 |
| KPI | Be Vietnam Pro | 30/40 | 700 | -0,01em |
| Body | Noto Sans | 16/24 | 400 | 0 |
| Body nhỏ | Noto Sans | 15/24 | 400 | 0 |
| Table | Noto Sans | 14/21 | 400 | 0 |
| Table header | Noto Sans | 14/20 | 600 | 0 |
| Label | Noto Sans | 14/20 | 500 | 0 |
| Button | Noto Sans | 15/20 | 600 | 0 |
| Badge | Noto Sans | 13/18 | 500 | 0 |
| Helper | Noto Sans | 13/20 | 400 | 0 |
| Caption | Noto Sans | 12/18 | 400 | 0 |

Tiếng Việt nhiều dấu: không dùng line-height sát (14/16), không khoá chiều cao khiến chữ bị cắt khi zoom. Số liệu/MSSV/tỷ lệ/ngày tháng dùng `font-variant-numeric: tabular-nums`.

### P1.2 Spacing thiếu nhịp

`DESIGN.md:33` chỉ 2–14px; code mở rộng thành 2/4/6/9/11/13/16/20/26/34 nhưng các mức 9/11/13/26/34 phá nhịp.

**Đề xuất hệ 4pt:** 0 · 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 (2px chỉ dùng căn icon/viền).

**Layout:**

| Thành phần | Đề xuất |
|---|---:|
| Vùng quản trị max-width | 1600px |
| Dashboard | 1440px |
| Form chỉnh sửa | 880px |
| Form đăng nhập | 440px |
| Trang xác minh | 720px |
| Sidebar mở / thu gọn | 248 / 72px |
| Topbar desktop / mobile | 64 / 56px |
| Card padding | 20 (lớn 24) |
| Card gap | 16–24 |
| Section gap | 32 |
| Hai form row | 20 |
| Label → input | 8 |
| Input → lỗi | 4 |
| Input/select height | 44 |
| Textarea min-height | 112 |
| Nút chính | 44 |

**Gutter theo breakpoint:**

| Viewport | Grid | Page padding | Gutter | Sidebar |
|---|---:|---:|---:|---|
| <576 | 4 | 16 | 12 | Drawer |
| 576–767 | 4 | 20 | 16 | Drawer |
| 768–991 | 8 | 24 | 16 | Drawer |
| 992–1199 | 12 | 24 | 20 | 72px |
| 1200–1399 | 12 | 32 | 24 | 248px |
| ≥1400 | 12 | 32 | 24 | 248px |

Bảng cuộn ngang **trong container**, không để cả trang cuộn ngang.

### P1.3 Cần hai mật độ bảng

| Nhóm | Nhu cầu | Cách đáp ứng |
|---|---|---|
| Sinh viên 18–22 | nhanh, gọn, mobile | body 16px, chạm 44–48px |
| Cán bộ 30–45 | xử lý nhiều hồ sơ | bảng desktop có chế độ compact |
| Giảng viên 45–60 | chữ rõ, ít chuyển động | mặc định comfortable |
| Nhà tuyển dụng | xác minh nhanh, tin cậy | một hành động chính, kết quả 20–24px |

| Thuộc tính | Comfortable (mặc định) | Compact |
|---|---:|---:|
| Hàng tối thiểu | 52px | 40px |
| Header bảng | 48px | 44px |
| Nội dung | 14/21 | 14/20 |
| Padding ngang ô | 16 | 12 |
| Padding dọc ô | 12 | 8 |
| Checkbox | 20 | 18 |
| Số dòng/trang | 25 | 50 |

Compact chỉ trên desktop có trỏ chính xác; cảm ứng giữ 44px; lưu theo người dùng; **không giảm font xuống 11–12px để tăng số hàng**.

### P1.4 Radius/shadow/motion thiên trang trí

`99px` tạo pill trên mọi control nhỏ → cảm giác app tiêu dùng/template tự sinh.

| Thành phần | Radius |
|---|---:|
| Checkbox | 4 |
| Badge | 6 |
| Input, select | 8 |
| Button | 8 |
| Menu item | 6 |
| Card / table container | 12 |
| Dropdown | 10 |
| Dialog | 16 |
| Avatar | 50% |
| Switch | 999 |

Pill chỉ cho switch và filter chip thật sự cần.

`shadow.1` alpha 0,2 nặng hơn `shadow.2` → hệ elevation mất nhất quán.

| Elevation | Đề xuất | Áp dụng |
|---|---|---|
| 0 | `none` | bảng, section, card có viền |
| 1 | `0 1px 3px rgb(15 23 42/.06)` | card nổi nhẹ |
| 2 | `0 4px 12px rgb(15 23 42/.10)` | dropdown, popover |
| 3 | `0 12px 32px rgb(15 23 42/.16)` | modal, drawer |

Card thường: `border: 1px solid #E4EAF3` + elevation 0; không phủ shadow toàn dashboard.

Motion: instant 0ms · fast 120ms · normal 180ms · slow 220ms. Không bounce, không đếm số KPI từ 0, không trượt từng card. Giữ `prefers-reduced-motion` (đã có ở `components.css:1116`), áp cả Chart.js.

### P1.5 WCAG 2.2 AA chưa thành tiêu chí nghiệm thu

| Hạng mục | Yêu cầu |
|---|---|
| Chữ thường / chữ lớn | ≥4,5:1 / ≥3:1 (≥24px hoặc 18,67px đậm) |
| Mọi cỡ 12–14px | ≥4,5:1 |
| Viền control, icon mang thông tin | ≥3:1 |
| Focus-visible | outline 2px, offset 2px, ≥3:1 |
| Target size (2.5.8) | ≥24px; sản phẩm: 44px, mobile 48px |
| Zoom 200% / reflow 320px | không mất nội dung, không cuộn ngang |
| Keyboard | Tab/Shift+Tab/Enter/Space/Esc |
| Focus bị che | không bị topbar/toolbar/dialog che |
| Trạng thái | có nhãn chữ + icon, không chỉ màu |
| Thông báo động | `role="status"` / `aria-live` |
| Form lỗi | `aria-invalid` + liên kết mô tả lỗi |

Focus ring:

```css
:focus-visible { outline: 2px solid var(--ws-focus); outline-offset: 2px; }
```

| Trường hợp | Màu | Tương phản |
|---|---|---:|
| Light trên trắng | `#00529C` | 7,82 |
| Light trên nền selected | `#00529C` | 6,77 |
| Dark trên card | `#6DBDED` | 7,99 |
| Trên xanh thương hiệu | `#FFFFFF` | 7,82 |

`components.css:797–801` đã đúng cho `.btn`; mở rộng cho link, checkbox, phân trang, row tương tác. Halo alpha 25% chỉ là bổ trợ.

### P1.6 Thiếu hệ component nghiệp vụ

Frontend đã có `AppShell`, `AppSidebar`, `AppTopbar`, `PortalPanel`, `PortalTable`, `PortalChip`, `PortalMetricCard`, `PortalPageHeader` — viết spec dựa trên các component này, không tạo biến thể trùng.

| Component | Yêu cầu cốt lõi |
|---|---|
| Sidebar | 248/72px; item 44px; icon 20; active nền xanh nhạt + tick trái 3px |
| Topbar | 64/56px; nút icon 44px; tài khoản/thông báo có nhãn truy cập |
| Page header | H1 30/40; tối đa một CTA chính; cách nội dung 24 |
| Button | cao 44 (compact 36); padding-x 16; icon 18–20; loading không đổi kích thước |
| Form field | input 44; label 14/20; gap 8; helper/error 13/20 |
| Data table | header 48; row 52; `aria-sort`; sticky header; vùng cuộn riêng |
| Filter bar | control 44; gap 12; hiện số bộ lọc; có "Xoá bộ lọc" |
| Pagination | bấm 44; 25/50/100 dòng; "1–25 trong 168" |
| Bulk selection | checkbox 20 trong vùng 44; trạng thái chọn một phần; ghi rõ phạm vi |
| Import wizard | 3 bước; nhãn bước 14/600; indicator 32; tách hồ sơ / tham gia |
| Preview lỗi Excel | số dòng gốc; cột lỗi ≥240; lọc dòng lỗi; nêu tên cột + cách sửa |
| Approval toolbar | ≥64; số lượng 16/600; duyệt/từ chối tách biệt |
| Status badge | 13/18; 4×8; icon 16; đủ 4 trạng thái |
| Empty state | icon 40; tiêu đề 18/26; mô tả 2–3 dòng; một CTA 44 |
| Skeleton | khớp kích thước cuối; 5–8 hàng giả; tắt khi reduced motion |
| Toast | ≤380; padding 16; thành công 5–7s; lỗi quan trọng không tự mất |
| Modal thu hồi | 520; padding 24; lý do bắt buộc; focus trap + khôi phục focus |
| PDF viewer | toolbar 56; zoom 50–200%; mobile toàn màn hình |
| Xác minh công khai | container 720; input 48; kết quả 20–24; chỉ dữ liệu công khai |
| Chart card | padding 24; tiêu đề 18/26; cao 280–320; có bảng dữ liệu thay thế |
| Audit log | row 52; thời gian tabular; lọc theo thời gian/người; panel chi tiết ≥400 |
| Lỗi trang | 16/24; nêu nguyên nhân + cách khắc phục; nút thử lại 44 |
| Tiến trình nền | hiện số lượng; `aria-live` có kiểm soát; retry từng hồ sơ lỗi |

Mỗi component tương tác khai báo: `Default / Hover / Focus-visible / Active / Disabled / Loading / Error / Selected` (chỉ trạng thái có nghĩa).

### P2.1 Tài liệu chưa phản ánh đối tượng

`DESIGN.md:17–19` chỉ ghi "authenticated users and operators" trong khi `README.md:34–54` có 4 nhóm. Cần 4 ngữ cảnh, mỗi ngữ cảnh một bố cục desktop + một mobile tham chiếu:

1. Quản trị cấp cao — tài khoản, phân quyền, cấu hình, audit log.
2. Cán bộ cấp chứng nhận — bảng dữ liệu, import, đối soát, duyệt hàng loạt.
3. Sinh viên — hồ sơ, hoạt động, tải PDF trên mobile.
4. Khách/nhà tuyển dụng — xác minh công khai, tin cậy, riêng tư.

### P2.2 Quy chuẩn nội dung quá chung

| Không nên | Nên |
|---|---|
| OK | Duyệt 25 sinh viên |
| Submit | Lưu thay đổi |
| Xử lý | Tạo chứng nhận |
| Invalid data | Dòng 12: MSSV chưa có trong hệ thống |
| Error | Không thể tạo PDF. Vui lòng thử lại |
| Success | Đã duyệt 24 sinh viên. 1 hồ sơ cần kiểm tra |
| Không có dữ liệu | Chưa có sinh viên tham gia hoạt động này |
| Bạn có chắc không? | Thu hồi chứng nhận CN-2026-00125? |

Nhãn nút = động từ + đối tượng, 2–6 từ.

---

## 4. Bộ token đã triển khai

Bộ token đầy đủ (light + dark, đã kiểm tương phản từng cặp) được hiện thực tại:

- `client/src/tokens/index.css` — token màu, chữ, spacing, radius, elevation, chart palette.
- `client/src/tokens/components.css` — quy chuẩn component dùng token.
- `client/scripts/check-contrast.mjs` — cổng WCAG chạy trong `npm test`.

Các cặp màu chốt:

| Vai trò | Light chữ/nền | Tỷ lệ | Dark chữ/nền | Tỷ lệ |
|---|---|---:|---|---:|
| Chính | `#0F172A / #FFFFFF` | 17,85 | `#E8EEF6 / #141F31` | 14,17 |
| Phụ | `#4A5768 / #FFFFFF` | 7,36 | `#B3C1D3 / #141F31` | 9,04 |
| Bổ trợ | `#556274 / #FFFFFF` | 6,20 | `#8FA0B5 / #141F31` | 6,19 |
| Success | `#15803D / #ECFDF3` | 4,76 | `#6EE7A8 / #12301F` | 9,30 |
| Warning | `#B45309 / #FFFBEB` | 4,84 | `#FBBF5C / #2C2413` | 9,28 |
| Danger | `#B53C0B / #FEF2F0` | 5,30 | `#FCA58A / #2E1A12` | 8,56 |
| Info | `#00529C / #E6F0F9` | 6,77 | `#6DBDED / #12283F` | 7,25 |
| Focus | `#00529C / #FFFFFF` | 7,82 | `#6DBDED / #141F31` | 7,99 |
| Viền input | `#708197 / #FFFFFF` | 3,98 | `#6B7D93 / #141F31` | 3,92 |

`#E4EAF3` trên trắng chỉ 1,21:1 — dùng cho đường chia hàng/viền card, **không** dùng làm viền control.

**Chart palette (6 series, mù màu thân thiện):**

| # | Light | Contrast | Dark | Contrast |
|---|---|---:|---|---:|
| 1 | `#0072B2` | 5,19 | `#56B4E9` | 7,17 |
| 2 | `#B84E00` | 5,09 | `#E69F00` | 7,34 |
| 3 | `#007A59` | 5,35 | `#46CF9B` | 8,39 |
| 4 | `#804C99` | 6,16 | `#C5A3FF` | 7,92 |
| 5 | `#936300` | 5,22 | `#F0E442` | 12,50 |
| 6 | `#A83D72` | 5,87 | `#CC79A7` | 5,40 |

Tối đa 6 series mặc định; line 2,5–3px + kiểu nét khác nhau; marker tròn/vuông/tam giác 6–8px; nhãn trục/legend/tooltip 14px; luôn có bảng dữ liệu thay thế; kiểm mô phỏng protanopia/deuteranopia/tritanopia.

---

## 5. Checklist bắt buộc: tránh giao diện nhìn quá AI

| # | ❌ Tránh | ✅ Thay bằng |
|---:|---|---|
| 1 | Gradient tím–xanh phủ toàn màn hình | Nền phẳng `#F5F7FA`, card trắng, xanh HUTECH `#00529C` |
| 2 | Glassmorphism, card trong suốt, `blur(16px)` nhiều lớp | Surface đặc 100%, viền 1px `#E4EAF3` |
| 3 | Glow xanh tím quanh nút/biểu đồ | Focus outline 2px, shadow ≤ alpha 0,16 cho dialog |
| 4 | Blob/ hình tròn trang trí 300–600px | Khoảng trống có chủ đích, logo trường, dữ liệu thật |
| 5 | Emoji làm icon | Một bộ SVG 20px, stroke 1,75–2px, có nhãn tiếng Việt |
| 6 | Hero 3 card đối xứng kiểu landing page | H1 căn trái 30px, bộ lọc bên phải, dữ liệu hiện ngay |
| 7 | Mọi thứ bo 16–24px | Button 8, card 12, badge 6, dialog ≤16 |
| 8 | Icon nét 1px trước mọi dòng | Icon 18–20px ở vị trí giúp nhận biết hành động |
| 9 | Badge pill 99px với 8–10 màu | Badge 6px, 4 màu ngữ nghĩa + 1 trung tính |
| 10 | Animation stagger/bounce/floating/KPI đếm từ 0 | Hover 120ms, menu 180ms, modal 220ms |
| 11 | Inter/Poppins mặc định | Noto Sans cho dữ liệu, Be Vietnam Pro cho heading |
| 12 | Mọi khoảng cách đều 24/32 | Nhịp 4–8 trong nhóm, 16–24 giữa card, 32 giữa section |
| 13 | KPI 48–64px thiếu ngữ cảnh | KPI 30/40, nhãn 14, có kỳ thống kê/mẫu số |
| 14 | Card lồng card, mỗi khối một shadow | Một lớp card, bên trong chia bằng border + gap 16 |
| 15 | Tiêu đề sáo rỗng "Chào mừng bạn đến với hành trình tri thức" | "Tổng quan", "Danh sách tham gia", "Xác minh chứng nhận" + CTA cụ thể |

**Dấu hiệu trong code hiện tại** (`client/src/tokens/index.css`): dòng 73 gradient nền, 74 panel `#fffffff5`, 96 `blur(16px)`, 99 pill 99px, 100 dialog 20px, 121 shadow blur 70px, 234–237 hai radial-gradient dark. Cần tinh giản trước tiên.

**Công thức thị giác:** nền trung tính sáng + xanh trường có chủ đích + heading tiếng Việt rõ + bảng thẳng hàng + viền mảnh + rất ít hiệu ứng.

---

## 6. Spec nhanh ba màn hình then chốt

### 6.1 Dashboard

```text
┌──────────┬──────────────────────────────────────────────┐
│ HUTECH   │ Topbar 64px                     Tài khoản    │
│          ├──────────────────────────────────────────────┤
│ Tổng quan│ Tổng quan                    [Năm học ▾]     │
│ Hoạt động│ ┌───────┐┌───────┐┌───────┐┌───────┐          │
│ Sinh viên│ │Lượt TG││SV riêng││Đã cấp││Chờ duyệt│       │
│ Tham gia │ └───────┘└───────┘└───────┘└───────┘          │
│ Chứng nhận│ ┌──────────────────────┐ ┌───────────────┐  │
│          │ │ Tỷ lệ theo khóa      │ │ Trạng thái CN │  │
│  248px   │ └──────────────────────┘ └───────────────┘  │
│          │ Danh sách cần xử lý            [Xem tất cả] │
└──────────┴──────────────────────────────────────────────┘
```

| Thành phần | Spec |
|---|---|
| Vùng nội dung | 1440px |
| Page padding | 32 / 16 |
| Grid | 12 cột, gutter 24 |
| H1 | 30/40/700 |
| Filter năm học | cao 44, rộng ≥180 |
| KPI | 4 card × 3 cột, padding 20, radius 12 |
| Nhãn / số / chú thích KPI | 14/20/500 · 30/40/700 · 13/20 |
| Chart | cột 7/5, cao 300 desktop · 240 mobile |
| Bảng cần xử lý | row 52, 5–8 dòng |
| Section gap | 32 |

**BR-11 bắt buộc:** "Tổng lượt tham gia" ≠ "Sinh viên duy nhất"; tỷ lệ theo khóa có mẫu số đúng; hiện kỳ thống kê; mẫu số 0 → "Chưa có dữ liệu".

Responsive: ≥1200 4 KPI; 768–1199 2×2; 360–767 2 cột nếu mỗi card ≥152px. Tránh: mỗi KPI một gradient, icon nền tròn lớn, donut nhiều nhóm.

### 6.2 Import Excel

```text
Nhập danh sách tham gia                    [Tải file mẫu]
Hoạt động: Hội thảo định hướng nghề nghiệp 2026

 1. Chọn tệp ────── 2. Kiểm tra dữ liệu ────── 3. Kết quả

┌──────────────────────────────────────────────────────┐
│ danh-sach.xlsx      248 dòng              [Đổi tệp]  │
│ Hợp lệ 230   Trùng 12   Có lỗi 6                     │
└──────────────────────────────────────────────────────┘
[Tìm MSSV, họ tên...] [Trạng thái ▾] [Chỉ xem lỗi]

┌─────┬────────────┬───────────┬─────────┬──────────────┐
│Dòng │ MSSV       │ Họ tên    │ Kết quả │ Chi tiết     │
│  2  │ 2212345678 │ Nguyễn An │ Hợp lệ  │ —            │
│  3  │ 2212345679 │ Trần Bình │ Trùng   │ Đã tham gia  │
│  4  │ 2299999999 │ Lê Minh   │ Có lỗi  │ MSSV không   │
│     │            │           │         │ tồn tại      │
└─────┴────────────┴───────────┴─────────┴──────────────┘
[Quay lại]        [Tải danh sách lỗi]    [Nhập 230 dòng]
```

| Thành phần | Spec |
|---|---|
| Container | 1600 |
| H1 / tên hoạt động | 30/40 · 16/24/500 |
| Stepper | indicator 32, nhãn 14/20 |
| Dropzone | min-height 180, padding 32, dashed 2px |
| Card tóm tắt | padding 20, radius 12, số lượng 20/28/600 |
| Search / filter | 280–360 × 44 |
| Header / hàng hợp lệ / hàng lỗi | 48 · 52 · 64 (tự giãn) |
| Cột dòng / MSSV / họ tên / trạng thái / chi tiết | 72 · 140 · ≥200 · 144 · ≥240 |
| Thanh hành động | min-height 72, padding 12 24 |

Màu kết quả: hợp lệ `#15803D/#ECFDF3` · trùng `#B45309/#FFFBEB` · lỗi `#B53C0B/#FEF2F0` · chưa kiểm `#4A5768/#EDF1F6`.

Nghiệp vụ: tách import hồ sơ và import tham gia (BR-03); ghi đúng số dòng Excel gốc; phân biệt trùng trong file vs đã có trong hệ thống; không tự mở khoá tài khoản Disabled; mỗi lỗi nêu tên trường + cách sửa. Nếu nhập một phần, CTA ghi `Nhập 230 dòng hợp lệ`; nếu bắt buộc sửa hết, nút disable + nêu lý do.

Mobile: stepper rút thành "Bước 2/3"; lọc 2 hàng; bảng cuộn ngang độc lập; nút chính 48 toàn chiều rộng; không dùng tooltip làm cách duy nhất xem lỗi.

### 6.3 Danh sách tham gia + duyệt hàng loạt

```text
Danh sách tham gia                          [Nhập Excel]
Hoạt động: Hội thảo định hướng nghề nghiệp 2026

[Tất cả 168] [Chờ duyệt 42] [Đã duyệt 120] [Từ chối 6]
[Tìm MSSV, họ tên...] [Khóa ▾] [Chứng nhận ▾] [Bộ lọc]

┌──────────────────────────────────────────────────────┐
│ Đã chọn 25 sinh viên   [Bỏ chọn] [Từ chối] [Duyệt 25]│
└──────────────────────────────────────────────────────┘
┌───┬────────────┬───────────┬──────┬───────────┬───────┐
│ □ │ MSSV       │ Họ tên    │ Khóa │ Phê duyệt │ CN    │
│ □ │ 2212345678 │ Nguyễn An │ K22  │ Chờ duyệt │ —     │
│ □ │ 2212345679 │ Trần Bình │ K22  │ Đã duyệt  │Tạo    │
└───┴────────────┴───────────┴──────┴───────────┴───────┘
Hiển thị 1–25 trong 168        [25 dòng ▾] [‹] 1 2 [›]
```

| Thành phần | Spec |
|---|---|
| Container | 1600 |
| H1 | 30/40/700 |
| Tabs | 48, 15/600; active `#00529C` + underline 3 |
| Search | 320 × 44 |
| Bulk toolbar | ≥64, padding 12 16, nền `#E6F0F9`, chữ `#00529C` 16/600 |
| Checkbox | 20 trong vùng 44 |
| Header / hàng / compact | 48 · 52 · 40 |
| Cột họ tên / MSSV / 2 cột trạng thái | ≥200 · 140 · ≥144 mỗi cột |
| Pagination | ≥64 |

Hành vi: checkbox 3 trạng thái; chỉ hồ sơ đủ điều kiện vào lệnh duyệt; đổi bộ lọc phải báo phạm vi chọn; "chọn tất cả kết quả" là hành động riêng; sau duyệt, cột chứng nhận vẫn có thể "Đang tạo"; PDF lỗi hiện `Thử tạo lại` (không tạo thêm lượt); dòng chọn có nền selected + tick trái 3px; thanh duyệt cố định không che hàng đang focus.

Responsive: <992 sidebar drawer; <768 filter nâng cao vào drawer; mobile ưu tiên MSSV/họ tên/trạng thái duyệt; thanh duyệt mobile cố định cuối màn hình ≥72 + `safe-area-inset-bottom`.

---

## 7. Top 7 việc cần làm ngay

| # | Việc |
|---|---|
| **1 — P0** | Đồng bộ `DESIGN.md` với `client/src/tokens/index.css`; tách light/dark; loại bỏ mọi cặp chữ–nền < 4,5:1 |
| **2 — P0** | Nâng sàn chữ nghiệp vụ 9,5–10,5px → 13px; body 16; bảng 14; input 16; heading 18/20/24/30/36 |
| **3 — P0** | Chuẩn hoá 3 trạng thái duyệt, 4 trạng thái chứng nhận, dialog thu hồi 520 có lý do bắt buộc |
| **4 — P1** | Spacing sang hệ 4pt; page padding 16–32; card 20–24; section 32 |
| **5 — P1** | Hoàn thiện `PortalTable`: density 52/40, filter, pagination, bulk select, keyboard |
| **6 — P1** | Tinh giản gradient/blur/pill/shadow: radius 8/12/16, elevation 0–3 |
| **7 — P1** | Bổ sung test AA: focus, zoom 200%, reflow 320px, target 44px, Chart.js, 3 màn hình chính × 2 theme |

---

## Nhận định cuối

StudentCertHub đã đủ nền tảng để thành một cổng dịch vụ đại học chuyên nghiệp; **không cần thay framework hay thay toàn bộ nhận diện**.

Chốt cho sản phẩm: Noto Sans + Be Vietnam Pro · màu `#00529C` · nền `#F5F7FA` + card trắng · body 16/24 · bảng 14/21 hàng 52 · nút & input 44 radius 8 · card 12 padding 20–24 viền 1px · lưới 12 cột gutter 24, section 32 · hiệu ứng nhẹ ≤220ms.

Đích đến: sinh viên tra cứu chứng nhận nhanh trên điện thoại, cán bộ xử lý hàng trăm hồ sơ mỗi ngày mà không mỏi mắt, nhà tuyển dụng tin kết quả xác minh ngay lần truy cập đầu.

---

## 8. Cập nhật 22/12/2026 — chốt dark mode "Graphite" và mặt thương hiệu

Bảng màu tối đã chốt: bề mặt trung tính (gần xám), xanh HUTECH `#00529C` chỉ còn là màu hành động. Nguồn chuẩn: `client/src/tokens/index.css`; cổng kiểm tra: `client/scripts/check-contrast.mjs` (chạy trong `npm test`).

| Token | Light | Dark | Ghi chú |
|---|---|---|---|
| `--ws-page-bg` | `#F5F7FA` | `#0B0F14` | nền trang |
| `--ws-panel` / `--ws-panel-solid` | `#FFFFFF` | `#131920` | card, panel |
| `--ws-tile` | `#FFFFFF` | `#18202A` | tile KPI |
| `--ws-sidebar` | `#FFFFFF` | `#0E1319` | sidebar |
| `--ws-chip-bg` | `#EDF1F6` | `#1C2530` | chip, inset |
| `--ws-fg` | `#0F172A` | `#E8EDF4` | chữ chính |
| `--ws-fg-2` | `#4A5768` | `#AEBBCC` | chữ phụ |
| `--ws-muted` | `#556274` | `#8997A7` | chữ mờ |
| `--ws-line` | `#E4EAF3` | `#273140` | hairline |
| `--ws-control` | `#708197` | `#6B7C90` | viền control |
| `--ws-hutech-text` / `--ws-focus` | `#00529C` | `#6DBDED` | link, focus |
| `--ws-brand-surface` | `#0A2A4A` | `#0B1E31` | cột thương hiệu trang đăng nhập |

Tương phản dark trên panel `#131920`: chữ chính `#E8EDF4` 15,03:1 · phụ `#AEBBCC` 9,07:1 · mờ `#8997A7` 5,93:1 · link/focus `#6DBDED` 8,55:1 · viền control `#6B7C90` 4,14:1. Trên brand surface: `#FFFFFF` 14,55:1 (light) / 16,88:1 (dark); `#D6E5F4` 11,35:1 / 13,16:1. Nút chính vẫn trắng trên `#00529C` (7,82:1).

**Vì sao bỏ navy bão hoà:** bản cũ dùng `#0C1524 / #141F31 / #1C2942` — ba bề mặt ám xanh nhưng khác hue, panel chỉ hơn nền ~1,2:1 nên card không đọc ra card, và cột brand `#00529C` sáng chói trên nền gần đen. Graphite tách bạch ba cấp bề mặt, giữ xanh thương hiệu cho hành động.

**Việc còn mở (tách phiên riêng):** khối logo và nửa dưới cột thương hiệu ở trang đăng nhập (`client/src/StudentLogin.jsx`). Chip logo bo tròn và watermark khiên đã bị đánh giá là chưa đạt; **không thay đổi bảng màu đã chốt** khi xử lý.
