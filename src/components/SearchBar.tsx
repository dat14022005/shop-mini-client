import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  categories: string[];
  sort: SortOrder | "";
  inStockOnly: boolean;
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockChange: (value: boolean) => void;
};

export default function SearchBar({
  keyword, category, categories, sort, inStockOnly,
  onKeywordChange, onCategoryChange, onSortChange, onInStockChange,
}: Props) {
  return (
    <div className="container search-bar">
      <input
        type="search"
        aria-label="Tìm sản phẩm"
        placeholder="Tìm theo tên sản phẩm"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
      <select aria-label="Lọc danh mục" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
        <option value="">Tất cả danh mục</option>
        {categories.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
      <select aria-label="Sắp xếp sản phẩm" value={sort} onChange={(event) => onSortChange(event.target.value as SortOrder | "")}>
        <option value="">Thứ tự mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
      <label className="stock-filter">
        <input type="checkbox" checked={inStockOnly} onChange={(event) => onInStockChange(event.target.checked)} />
        Chỉ hiện sản phẩm còn hàng
      </label>
    </div>
  );
}
