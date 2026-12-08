import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";

export default function ProductDetailPage() {
  const { id } = useParams();
  return <ProductDetail key={id} id={Number(id)} />;
}

function ProductDetail({ id }: { id: number }) {
  const navigate = useNavigate();
  const { add, items } = useCart();
  const [products, setProducts] = useState<Product[]>();
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState("1");

  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then(setProducts)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [id]);

  if (error) return <p className="container status error" role="alert">{error}</p>;
  if (!products) return <p className="container status" role="status">Đang tải...</p>;
  const product = products.find((item) => item.id === id);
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
  const related = products
    .filter((item) => item.category === product.category && item.id !== id)
    .slice(0, 3);

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <Link className="product-category" to={`/category/${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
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
      {related.length > 0 && <ProductList title="Sản phẩm tương tự" items={related} />}
    </>
  );
}
