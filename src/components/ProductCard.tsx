import { Link } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product }: { product: Product }) {
  const { add, items } = useCart();
  const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const path = `/products/${product.id}`;

  return (
    <article className="product-card">
      <Link to={path}><img src={product.image} alt={product.name} /></Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name"><Link to={path}>{product.name}</Link></h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        {product.stock === 0 && <span className="badge-out">Hết hàng</span>}
        <button className="btn" disabled={quantity >= product.stock} onClick={() => add(product)}>
          {product.stock > 0 && quantity >= product.stock ? "Đã thêm hết tồn kho" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
