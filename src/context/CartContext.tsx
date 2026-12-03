import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem } from "../utils/cart";
import { addToCart, calcTotal, countItems, removeFromCart, updateQuantity } from "../utils/cart";

import { CartContext } from "./cart-context";
import type { CartContextValue } from "./cart-context";

const STORAGE_KEY = "shopmini-cart";

function loadCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      Number.isInteger(item?.product?.id) &&
      typeof item.product.name === "string" &&
      Number.isFinite(item.product.price) &&
      Number.isInteger(item.product.stock) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= item.product.stock
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Giỏ hàng vẫn hoạt động trong phiên hiện tại nếu bộ nhớ không khả dụng.
    }
  }, [items]);

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    add: (product, quantity = 1) => {
      if (!Number.isInteger(quantity) || quantity < 1) return;
      setItems((prev) => {
        const current = prev.find((item) => item.product.id === product.id)?.quantity ?? 0;
        const amount = Math.min(quantity, product.stock - current);
        return amount > 0 ? addToCart(prev, product, amount) : prev;
      });
    },
    changeQuantity: (id, quantity) => {
      if (!Number.isInteger(quantity)) return;
      setItems((prev) => {
        const item = prev.find(({ product }) => product.id === id);
        return item ? updateQuantity(prev, id, Math.min(quantity, item.product.stock)) : prev;
      });
    },
    remove: (id) => setItems((prev) => removeFromCart(prev, id)),
    clear: () => setItems([]),
  };

  return <CartContext value={value}>{children}</CartContext>;
}
