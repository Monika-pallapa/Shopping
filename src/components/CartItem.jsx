import { useState } from "react";
import { useCart } from "../context/CartContext";
import { CARD_BG } from "../data/products";
import { TrashIcon, PlusIcon, MinusIcon } from "./Icons";

function CartItem({ item }) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const [removing, setRemoving] = useState(false);

  const bg = CARD_BG[item.id % CARD_BG.length];

  const handleRemove = () => {
    setRemoving(true);
    setTimeout(() => removeFromCart(item.id), 280);
  };

  return (
    <div
      className={`cart-item-row${removing ? " removing" : " anim-fade-up"}`}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: 80,
          height: 80,
          background: bg,
          flexShrink: 0,
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid var(--line)",
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--muted)",
            marginBottom: 3,
            fontWeight: 500,
          }}
        >
          {item.category}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 16,
            fontWeight: 500,
            color: "var(--text)",
            marginBottom: 6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {item.name}
        </h3>
        <div className="price-dash" />
        <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "var(--red)",
              fontFamily: "'Jost', sans-serif",
            }}
          >
            ${(item.price * item.qty).toFixed(2)}
          </span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            ${item.price} each
          </span>
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <button
          onClick={handleRemove}
          className="btn-ghost"
          style={{ color: "var(--muted)", transition: "color 0.15s" }}
          onMouseOver={(e) => (e.currentTarget.style.color = "var(--red)")}
          onMouseOut={(e) => (e.currentTarget.style.color = "var(--muted)")}
          aria-label="Remove item"
        >
          <TrashIcon size={14} />
        </button>

        {/* Quantity */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <button
            className="qty-btn"
            onClick={() => decreaseQuantity(item.id)}
            aria-label="Decrease quantity"
            style={{ borderRadius: "2px 0 0 2px" }}
          >
            <MinusIcon size={11} />
          </button>
          <span
            style={{
              width: 32,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 600,
              borderTop: "1px solid var(--line)",
              borderBottom: "1px solid var(--line)",
              color: "var(--text)",
              fontFamily: "'Jost', sans-serif",
            }}
          >
            {item.qty}
          </span>
          <button
            className="qty-btn"
            onClick={() => increaseQuantity(item.id)}
            aria-label="Increase quantity"
            style={{ borderRadius: "0 2px 2px 0" }}
          >
            <PlusIcon size={11} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
