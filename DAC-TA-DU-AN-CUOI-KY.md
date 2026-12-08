# Đặc tả dự án cuối kỳ ShopMini Sách

ShopMini Sách là cửa hàng sách trực tuyến dành cho người đọc muốn tìm sách theo chủ đề và đặt mua bằng hình thức thanh toán khi nhận hàng. Nhân viên cửa hàng quản lý số lượng sách và theo dõi đơn trên một trang riêng. Bản đầu dùng dữ liệu mẫu để trình diễn luồng từ tìm sách đến xác nhận đơn.

## User story và mức ưu tiên MoSCoW

| Ưu tiên | User story |
| --- | --- |
| Must | Là khách hàng, tôi muốn tìm theo tên sách hoặc tác giả và lọc theo thể loại để tìm được cuốn phù hợp. |
| Must | Là khách hàng, tôi muốn xem mô tả, tác giả, giá và tồn kho để quyết định mua bao nhiêu cuốn. |
| Must | Là khách hàng, tôi muốn thêm, sửa số lượng và xóa sách trong giỏ để kiểm tra đơn trước khi đặt. |
| Must | Là khách hàng, tôi muốn nhập tên, số điện thoại và địa chỉ giao hàng rồi nhận mã đơn để theo dõi việc giao sách. |
| Must | Là nhân viên, tôi muốn xem đơn mới và cập nhật trạng thái để biết đơn nào cần chuẩn bị hoặc giao. |
| Should | Là nhân viên, tôi muốn cập nhật tồn kho để khách chỉ đặt được số lượng cửa hàng có thể giao. |
| Could | Là khách hàng, tôi muốn xem sách tương tự để khám phá thêm sách cùng thể loại. |
| Won’t (bản đầu) | Là khách hàng, tôi muốn thanh toán trực tuyến để hoàn tất thanh toán trước khi nhận sách. |

Khi đặt hàng, hệ thống kiểm tra lại tồn kho. Đơn hợp lệ có mã xác nhận và bắt đầu ở trạng thái **Chờ xử lý**. Nhân viên chuyển đơn sang **Đang giao** hoặc **Đã giao** sau khi xử lý.

## Sitemap

```text
Khách hàng
├─ /                     Danh mục sách và tìm kiếm
├─ /category/:name       Sách theo thể loại
├─ /books/:id            Chi tiết sách
├─ /cart                 Giỏ hàng
├─ /checkout             Thông tin giao hàng
└─ /orders/:code         Xác nhận và trạng thái đơn

Nhân viên
├─ /admin/orders         Danh sách đơn và cập nhật trạng thái
└─ /admin/books          Quản lý tồn kho
```

## Wireframe 3 trang chính

```text
TRANG CHỦ  /
┌──────────────────────────────────────────────────────────┐
│ ShopMini Sách                                [Giỏ hàng]  │
├──────────────────────────────────────────────────────────┤
│ [ Tìm tên sách hoặc tác giả             ] [Thể loại ▾]   │
│ [Ảnh] Tên sách A          [Ảnh] Tên sách B                │
│       Tác giả · Giá             Tác giả · Giá            │
│       [Xem chi tiết]            [Xem chi tiết]           │
└──────────────────────────────────────────────────────────┘

CHI TIẾT SÁCH  /books/:id
┌──────────────────────────────────────────────────────────┐
│ [← Danh mục]                                 [Giỏ hàng]  │
├──────────────────────────────────────────────────────────┤
│ ┌──────────┐  Tên sách · Tác giả                          │
│ │ Ảnh bìa  │  Thể loại · Giá · Tồn kho                    │
│ └──────────┘  Mô tả sách                                 │
│               Số lượng [−] [1] [+]   [Thêm vào giỏ]       │
└──────────────────────────────────────────────────────────┘

GIỎ HÀNG  /cart
┌──────────────────────────────────────────────────────────┐
│ [← Tiếp tục mua]                        Giỏ hàng (1)    │
├──────────────────────────────────────────────────────────┤
│ Sách          Đơn giá       Số lượng      Thành tiền     │
│ Tên sách A    120.000 đ      [−][1][+]     120.000 đ [Xóa]│
│ [Xóa hết]                    Tổng cộng    120.000 đ      │
│                                    [Nhập địa chỉ giao]   │
└──────────────────────────────────────────────────────────┘
```
