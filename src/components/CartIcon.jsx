import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { BagIcon } from "./Icons";

function CartIcon({ onClick }) {
  const { cartCount } = useCart();
  const [bounce, setBounce] = useState(false);
  const [prevCount, setPrevCount] = useState(cartCount);

  useEffect(() => {
    if (cartCount !== prevCount) {
      setBounce(true);
      const t = setTimeout(() => setBounce(false), 380);
      setPrevCount(cartCount);
      return () => clearTimeout(t);
    }
  }, [cartCount, prevCount]);

  return (
    <button
      onClick={onClick}
      className="btn-ghost"
      style={{ position: "relative", padding: "4px" }}
      aria-label={`Cart (${cartCount} items)`}
    >
      <div style={{ animation: bounce ? "badgeBounce 0.38s ease" : undefined }}>
        <BagIcon size={20} />
      </div>

      {cartCount > 0 && (
        <span
          className="cart-badge"
          style={{ animation: bounce ? "badgeBounce 0.38s ease" : undefined }}
        >
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}

export default CartIcon;
