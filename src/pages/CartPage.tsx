import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  return (
    <section className="container">
      <h1 className="section-title">Giỏ hàng</h1>
      {items.length === 0 ? (
        <div className="status">
          <p>Giỏ hàng đang trống.</p>
          <Link to="/">← Tiếp tục mua sắm</Link>
        </div>
      ) : (
        <>
          <div className="cart-table-wrap">
            <table className="cart-table">
              <thead>
                <tr>
                  <th scope="col">Sản phẩm</th>
                  <th scope="col">Đơn giá</th>
                  <th scope="col">Số lượng</th>
                  <th scope="col">Thành tiền</th>
                  <th scope="col">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ product, quantity }) => (
                  <tr key={product.id}>
                    <td><Link to={`/products/${product.id}`}>{product.name}</Link></td>
                    <td>{formatPrice(product.price)}</td>
                    <td>
                      <div className="qty">
                        <button aria-label={`Giảm số lượng ${product.name}`}
                          onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
                        <span>{quantity}</span>
                        <button aria-label={`Tăng số lượng ${product.name}`}
                          disabled={quantity >= product.stock}
                          onClick={() => changeQuantity(product.id, quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td>{formatPrice(product.price * quantity)}</td>
                    <td><button className="link-btn" aria-label={`Xóa ${product.name}`}
                      onClick={() => remove(product.id)}>Xóa</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cart-summary">
            <button className="link-btn" type="button" onClick={clear}>Xóa hết</button>
            <span>Tổng cộng <strong>{formatPrice(total)}</strong></span>
            <button className="btn" disabled>Đặt hàng (buổi 7)</button>
          </div>
        </>
      )}
    </section>
  );
}
