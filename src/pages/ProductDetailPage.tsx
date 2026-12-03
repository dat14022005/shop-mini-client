import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/format";

export default function ProductDetailPage() {
  const { id } = useParams();
  return <ProductDetail key={id} id={Number(id)} />;
}

function ProductDetail({ id }: { id: number }) {
  const navigate = useNavigate();
  const { add, items } = useCart();
  const [product, setProduct] = useState<Product>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState("1");

  useEffect(() => {
    const controller = new AbortController();
    getProductById(id, controller.signal)
      .then(setProduct)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="container status" role="status">Đang tải...</p>;
  if (error) return <p className="container status error" role="alert">{error}</p>;
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const inCart = items.find((item) => item.product.id === id)?.quantity ?? 0;
  const remaining = product.stock - inCart;

  return (
    <div className="container detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-price">{formatPrice(product.price)}</p>
        {product.description && <p>{product.description}</p>}
        <p>Còn lại {product.stock} sản phẩm</p>
        {remaining > 0 ? (
          <form className="detail-actions" onSubmit={(event) => {
            event.preventDefault();
            const amount = Number(quantity);
            if (!Number.isInteger(amount) || amount < 1 || amount > remaining) return;
            add(product, amount);
            navigate("/cart");
          }}>
            <label htmlFor="product-quantity">Số lượng</label>
            <input id="product-quantity" type="number" required min={1} max={remaining}
              value={quantity} onChange={(event) => setQuantity(event.target.value)} />
            <button className="btn" type="submit">Mua ngay</button>
          </form>
        ) : (
          <span className="badge-out">{product.stock === 0 ? "Hết hàng" : "Đã thêm hết tồn kho"}</span>
        )}
      </div>
    </div>
  );
}
