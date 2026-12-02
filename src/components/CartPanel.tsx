import { useEffect, useRef } from "react";
import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onClose: () => void;
};

export default function CartPanel({ items, onChangeQuantity, onRemove, onClear, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog ref={dialogRef} className="cart-panel" aria-labelledby="cart-title" onCancel={onClose}>
      <div className="cart-head">
        <h2 id="cart-title">Giỏ hàng</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
          ✕
        </button>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p className="empty">Giỏ hàng đang trống.</p>
          <button className="btn" onClick={onClose}>Tiếp tục mua sắm</button>
        </div>
      ) : (
        <ul className="cart-list">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart-item">
              <div>
                <strong>{product.name}</strong>
                <p>{formatPrice(product.price)}</p>
              </div>
              <div className="qty">
                <button aria-label={`Giảm số lượng ${product.name}`} onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                <span>{quantity}</span>
                <button
                  onClick={() => onChangeQuantity(product.id, quantity + 1)}
                  aria-label={`Tăng số lượng ${product.name}`} disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <button className="link-btn" onClick={() => onRemove(product.id)}>
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <button className="link-btn cart-clear" onClick={onClear}>Xóa hết</button>
      )}

      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
    </dialog>
  );
}
