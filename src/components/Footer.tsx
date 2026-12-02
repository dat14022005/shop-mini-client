const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="gioi-thieu" className="footer">
      <div className="container footer-inner">
        <p>© {year} ShopMini · Bài tập môn Công nghệ lập trình hiện đại</p>
        <p>Hotline: 1900 0000 · Email: hotro@shopmini.vn</p>
      </div>
    </footer>
  );
}
