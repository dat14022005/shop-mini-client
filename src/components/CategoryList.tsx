import { categories } from "../data/categories";

type Props = {
  category: string;
  onChange: (category: string) => void;
};

export default function CategoryList({ category, onChange }: Props) {
  return (
    <section id="san-pham" className="container category-section" aria-labelledby="category-title">
      <h2 id="category-title">Danh mục sản phẩm</h2>
      <div className="category-list">
        <button className="category-item" aria-pressed={category === ""} onClick={() => onChange("")}>
          Tất cả
        </button>
        {categories.map((name) => (
          <button key={name} className="category-item" aria-pressed={category === name} onClick={() => onChange(name)}>
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
