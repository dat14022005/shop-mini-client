# Báo cáo Lab 4 ShopMini

## Bước 1 — User story và sitemap

- Là khách hàng, tôi muốn tìm và lọc sản phẩm để nhanh chóng chọn được món phù hợp.
- Là khách hàng, tôi muốn xem mô tả, giá và tồn kho của sản phẩm để quyết định mua.
- Là khách hàng, tôi muốn sửa số lượng hoặc xóa từng sản phẩm trong giỏ để kiểm tra tổng tiền trước khi đặt hàng.
- Là khách hàng, tôi muốn giỏ hàng vẫn còn sau khi tải lại trang để tiếp tục mua sắm.

| URL | Trang | Component |
| --- | --- | --- |
| `/` | Trang chủ | `HomePage` |
| `/products/:id` | Chi tiết sản phẩm | `ProductDetailPage` |
| `/cart` | Giỏ hàng | `CartPage` |
| `/about` | Giới thiệu | `AboutPage` |
| `*` | Không tìm thấy | `NotFoundPage` |

Các trang dùng chung `Layout` với Header, Outlet và Footer.

## Bước 2 — Điều hướng nhiều trang

Cài `react-router` 8.5.3 và bọc ứng dụng bằng `BrowserRouter`. `App.tsx` khai báo năm tuyến đường. `Layout.tsx` dùng `Outlet` để đặt nội dung mỗi trang giữa Header và Footer. Header dùng `Link` và `NavLink` để chuyển trang và đánh dấu mục đang mở.

## Bước 3 — Dữ liệu và trang chủ

Thêm mô tả vào kiểu `Product` và tạo `public/data/products.json` với sáu sản phẩm. `productService.ts` dùng `fetch` để tải danh sách và tìm theo ID. `HomePage` gọi service bằng `useEffect` và hiển thị trạng thái đang tải, lỗi hoặc danh sách. Trang chủ giữ banner, bộ lọc từ khóa, danh mục, giá và tùy chọn chỉ hiện hàng còn tồn.

## Bước 4 — Giỏ hàng dùng chung

`CartProvider` quản lý giỏ hàng và lưu dữ liệu vào khóa `shopmini-cart` trong `localStorage`. Header, thẻ sản phẩm, trang chi tiết và trang giỏ hàng truy cập cùng một giỏ qua `useCart`. Số lượng trên Header và tổng tiền được tính từ dữ liệu giỏ. Thao tác thêm hoặc tăng số lượng bị giới hạn theo tồn kho.

## Bước 5 — Các trang còn lại

- Trang chi tiết đọc ID từ URL, tải mô tả và tồn kho, rồi chuyển sang giỏ khi khách bấm **Mua ngay**.
- Trang giỏ hàng thay hộp thoại Lab 3 bằng bảng đơn giá, số lượng và thành tiền. Khách có thể tăng, giảm hoặc xóa từng dòng.
- Trang giới thiệu và trang 404 dùng chung Layout. Đường dẫn đến một ID không tồn tại hiện thông báo riêng.
- CSS bổ sung bố cục chi tiết hai cột, bảng giỏ và màu cho mục điều hướng đang chọn.

## Kết quả kiểm tra

| Kiểm tra | Kết quả |
| --- | --- |
| Tải JSON và mở trang chủ | Hiển thị 6 sản phẩm |
| Mở tên sản phẩm trên trang chủ | Chuyển đến `/products/1` trong cùng phiên trang |
| Mua 2 Áo thun basic | Chuyển đến `/cart`, tổng cộng 300.000 đ |
| Tải lại trang giỏ | Số lượng 2 và tổng tiền vẫn còn |
| Tăng rồi xóa sản phẩm | Tổng tăng lên 450.000 đ rồi giỏ trở về trạng thái trống |
| Mở `/products/999`, `/abc` và `/about` | Hiển thị đúng nội dung tương ứng |
| Chặn yêu cầu tải JSON | Hiển thị thông báo lỗi |

[Ảnh trang giỏ hàng sau khi tải lại](GIO-HANG-SAU-F5.png)
