import { useId } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  const titleId = useId();

  return (
    <section className="container product-section" aria-labelledby={titleId}>
      <h2 id={titleId} className="section-title">
        {title} <small>({items.length})</small>
      </h2>
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
