import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then(setProducts)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading) return <p className="container status" role="status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error" role="alert">{error}</p>;

  const available = inStockOnly ? products.filter(({ stock }) => stock > 0) : products;
  const visible = filterProducts(available, { keyword, category, sort: sort || undefined });

  return (
    <>
      <Banner />
      <CategoryList category={category} onChange={setCategory} />
      <SearchBar
        keyword={keyword}
        category={category}
        categories={getCategories(products)}
        sort={sort}
        inStockOnly={inStockOnly}
        onCategoryChange={setCategory}
        onInStockChange={setInStockOnly}
        onKeywordChange={setKeyword}
        onSortChange={setSort}
      />
      <ProductList title="Sản phẩm" items={visible} />
    </>
  );
}
