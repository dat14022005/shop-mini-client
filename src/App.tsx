import { useState } from "react";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { categories } from "./data/categories";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts } from "./utils/product";
import type { SortOrder } from "./utils/product";
import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

const cheapProducts = filterProducts(products, { maxPrice: 300000, sort: "asc" });
const electronics = filterProducts(products, { category: "Điện tử" });
const lowStockProducts = products.filter(({ stock }) => stock >= 1 && stock <= 5);

function App() {
  // State: dữ liệu thay đổi theo thao tác của người dùng
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showCart, setShowCart] = useState(false);

  // Giá trị suy ra từ state: tính lại mỗi lần render, không cần state riêng
  const availableProducts = inStockOnly ? products.filter(({ stock }) => stock > 0) : products;
  const visibleProducts = filterProducts(availableProducts, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  const hasFilters = Boolean(keyword.trim() || category || sort || inStockOnly);

  // Hàm xử lý sự kiện: luôn tạo mảng mới, không sửa trực tiếp state cũ
  const handleAdd = (product: Product) => {
    setCart((prev) => {
      const quantity = prev.find((item) => item.product.id === product.id)?.quantity ?? 0;
      return quantity < product.stock ? addToCart(prev, product) : prev;
    });
    setShowCart(true);
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  return (
    <>
      <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(!showCart)} />
      <main>
        <Banner />
        <CategoryList category={category} onChange={setCategory} />
        <SearchBar
          keyword={keyword}
          category={category}
          categories={categories}
          sort={sort}
          inStockOnly={inStockOnly}
          onCategoryChange={setCategory}
          onInStockChange={setInStockOnly}
          onKeywordChange={setKeyword}
          onSortChange={setSort}
        />
        <ProductList title={hasFilters ? "Sản phẩm" : "Sản phẩm nổi bật"} items={visibleProducts} onAdd={handleAdd} />
        {!hasFilters && (
          <>
            <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} onAdd={handleAdd} />
            <ProductList title="Đồ điện tử" items={electronics} onAdd={handleAdd} />
            <ProductList title="Sản phẩm sắp hết hàng" items={lowStockProducts} onAdd={handleAdd} />
          </>
        )}
      </main>
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={() => setCart([])}
          onClose={() => setShowCart(false)}
        />
      )}
      <Footer />
    </>
  );
}

export default App;
