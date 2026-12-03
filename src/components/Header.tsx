import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">Shop<span>Mini</span></Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>Trang chủ</NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
        </nav>
        <NavLink to="/cart" className="cart-link">
          Giỏ hàng <span className="cart-count">{count}</span>
        </NavLink>
      </div>
    </header>
  );
}
