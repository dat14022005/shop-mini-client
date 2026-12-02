type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#trang-chu" className="logo">
          Shop<span>Mini</span>
        </a>
        <nav className="nav" aria-label="Điều hướng chính">
          <a href="#trang-chu">Trang chủ</a>
          <a href="#san-pham">Sản phẩm</a>
          <a href="#gioi-thieu">Giới thiệu</a>
        </nav>
        <button className="cart-link" onClick={onCartClick}>
          Giỏ hàng <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
