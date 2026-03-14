import { createContext, useContext, useCallback, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

/* ── Context ── */
const CartContext = createContext(null);

/* ── Provider ── */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage("forma_cart", []);
  const [toasts, setToasts]       = useState([]);

  /* Toast helper */
  const showToast = useCallback((msg, type = "ok") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);

  /* Cart actions */
  const addToCart = useCallback(
    (product) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { ...product, qty: 1 }];
      });
      showToast(`Added to cart`);
    },
    [setCartItems, showToast]
  );

  const removeFromCart = useCallback(
    (id) => {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
      showToast("Item removed", "rm");
    },
    [setCartItems, showToast]
  );

  const increaseQuantity = useCallback(
    (id) =>
      setCartItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
      ),
    [setCartItems]
  );

  const decreaseQuantity = useCallback(
    (id) =>
      setCartItems((prev) => {
        const item = prev.find((i) => i.id === id);
        if (!item) return prev;
        if (item.qty <= 1) return prev.filter((i) => i.id !== id);
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i));
      }),
    [setCartItems]
  );

  const clearCart = useCallback(() => setCartItems([]), [setCartItems]);

  /* Derived totals */
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal  = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax       = subtotal * 0.08;
  const shipping  = subtotal > 500 ? 0 : subtotal > 0 ? 12 : 0;
  const total     = subtotal + tax + shipping;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
        subtotal,
        tax,
        shipping,
        total,
        toasts,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/* ── Hook ── */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export default CartContext;
