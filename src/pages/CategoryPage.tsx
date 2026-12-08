import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts } from "../utils/product";

export default function CategoryPage() {
  const { name = "" } = useParams();
  const [products, setProducts] = useState<Product[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then(setProducts)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, []);

  if (error) return <p className="container status error" role="alert">{error}</p>;
  if (!products) return <p className="container status" role="status">Đang tải sản phẩm...</p>;

  const matches = filterProducts(products, { category: name });
  if (matches.length === 0) {
    return (
      <div className="container status">
        <h1>Không tìm thấy danh mục</h1>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return <ProductList title={name} items={matches} />;
}
