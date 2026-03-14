import { useState } from "react";
import { useCart } from "../context/CartContext";
import { CARD_BG } from "../data/products";
import { BagIcon, CheckIcon, StarIcon } from "./Icons";

function StarRating({ rating, reviews }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <StarIcon key={s} filled={s <= Math.round(rating)} size={11} />
      ))}
      <span
        style={{
          fontSize: 11,
          color: "var(--muted)",
          marginLeft: 3,
          fontFamily: "'Jost', sans-serif",
        }}
      >
        ({reviews?.toLocaleString()})
      </span>
    </div>
  );
}

function ProductCard({ product, index = 0, delay = 0 }) {
  const { addToCart, cartItems } = useCart();
  const [adding, setAdding]     = useState(false);

  const inCart = cartItems.some((i) => i.id === product.id);
  const bg     = CARD_BG[index % CARD_BG.length];
  const disc   = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAdd = () => {
    if (adding) return;
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 500);
  };

  return (
    <div
      className="product-card anim-fade-up"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* ── Image area ── */}
      <div
        style={{
          position: "relative",
          background: bg,
          height: 280,
          overflow: "hidden",
        }}
      >
        <img
          className="card-img"
          src={product.image}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          loading="lazy"
        />

        {disc > 0 && (
          <span
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              background: "var(--red)",
              color: "#fff",
              fontSize: 9,
              fontWeight: 600,
              fontFamily: "'Jost', sans-serif",
              letterSpacing: "0.1em",
              padding: "4px 9px",
              borderRadius: 2,
            }}
          >
            -{disc}%
          </span>
        )}

        {inCart && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "var(--green)",
              color: "#fff",
              fontSize: 9,
              fontWeight: 600,
              fontFamily: "'Jost', sans-serif",
              letterSpacing: "0.08em",
              padding: "4px 9px",
              borderRadius: 2,
            }}
          >
            ✓ IN CART
          </span>
        )}
      </div>

      {/* ── Info area ── */}
      <div
        style={{
          padding: "18px 18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          flex: 1,
          borderTop: "1px solid var(--line)",
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--muted)",
            fontWeight: 500,
          }}
        >
          {product.category}
        </span>

        <h3
          style={{
            fontSize: 15,
            fontWeight: 500,
            color: "var(--text)",
            lineHeight: 1.3,
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            fontSize: 12,
            color: "var(--muted)",
            lineHeight: 1.65,
            fontWeight: 300,
            flexGrow: 1,
          }}
        >
          {product.description}
        </p>

        <StarRating rating={product.rating} reviews={product.reviews} />

        <div style={{ marginTop: 8 }}>
          <div className="price-dash" />
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: "var(--red)",
                fontFamily: "'Jost', sans-serif",
              }}
            >
              ${product.price.toFixed(2)}
            </span>
            <span
              style={{
                fontSize: 12,
                color: "var(--muted)",
                textDecoration: "line-through",
              }}
            >
              ${product.originalPrice}
            </span>
          </div>
        </div>

        <button
          className="btn-dark"
          onClick={handleAdd}
          style={{
            marginTop: 10,
            padding: "10px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            background: inCart ? "var(--green)" : "var(--text)",
            width: "100%",
          }}
        >
          {adding ? (
            <span className="spinner" />
          ) : inCart ? (
            <><CheckIcon size={12} /> In Cart</>
          ) : (
            <><BagIcon size={14} /> Add to Cart</>
          )}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
