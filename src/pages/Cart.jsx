import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { ArrowRightIcon, ArrowLeftIcon, TrashIcon } from "../components/Icons";

function Cart({ onNavigate }) {
  const { cartItems, clearCart, cartCount, subtotal, tax, shipping, total } = useCart();

  /* ── Empty state ── */
  if (!cartItems.length) {
    return (
      <div className="page-wrapper">
        <div className="empty-state">
          <div className="empty-icon">◻</div>
          <h2
            className="anim-fade-up"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.8rem",
              fontWeight: 400,
              fontStyle: "italic",
              marginBottom: 10,
            }}
          >
            Your cart is empty
          </h2>
          <p
            className="anim-fade-up delay-1"
            style={{
              color: "var(--muted)",
              fontSize: 13,
              marginBottom: 32,
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            You haven't added anything yet.
            <br />
            Explore our curated collection.
          </p>
          <button
            className="btn-dark anim-fade-up delay-2"
            onClick={() => onNavigate("products")}
            style={{
              padding: "12px 28px",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            Browse Products <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>
    );
  }

  const summaryRows = [
    { label: "Subtotal",   value: `$${subtotal.toFixed(2)}` },
    { label: "Tax (8%)",   value: `$${tax.toFixed(2)}` },
    { label: "Shipping",   value: shipping === 0 ? "Free" : `$${shipping.toFixed(2)}` },
  ];

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 32px 60px" }}>

        {/* Header */}
        <div className="anim-fade-up" style={{ marginBottom: 32 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>Shopping</p>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              borderBottom: "1px solid var(--line)",
              paddingBottom: 16,
            }}
          >
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.8rem",
                fontWeight: 500,
              }}
            >
              Your Cart{" "}
              <em
                style={{
                  fontSize: "1rem",
                  color: "var(--muted)",
                  fontWeight: 400,
                }}
              >
                ({cartCount} item{cartCount !== 1 ? "s" : ""})
              </em>
            </h1>

            <button
              onClick={clearCart}
              className="btn-ghost"
              style={{
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
                fontFamily: "'Jost', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 4,
                transition: "color 0.15s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--red)")}
              onMouseOut={(e)  => (e.currentTarget.style.color = "var(--muted)")}
            >
              <TrashIcon size={12} /> Clear all
            </button>
          </div>
        </div>

        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: 28,
            alignItems: "start",
          }}
        >
          {/* ── Cart items ── */}
          <div className="anim-slide-l">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
            <button
              className="btn-outline"
              onClick={() => onNavigate("products")}
              style={{
                marginTop: 20,
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <ArrowLeftIcon size={13} /> Continue Shopping
            </button>
          </div>

          {/* ── Order summary ── */}
          <div
            className="anim-slide-r"
            style={{
              background: "var(--off)",
              border: "1px solid var(--line)",
              padding: 24,
              position: "sticky",
              top: 70,
              borderRadius: 4,
            }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                fontWeight: 500,
                marginBottom: 20,
              }}
            >
              Order Summary
            </h2>

            {summaryRows.map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12,
                  marginBottom: 10,
                }}
              >
                <span style={{ color: "var(--muted)" }}>{label}</span>
                <span
                  style={{
                    fontWeight: 500,
                    color: value === "Free" ? "var(--green)" : "var(--text)",
                  }}
                >
                  {value}
                </span>
              </div>
            ))}

            <div style={{ height: 1, background: "var(--line)", margin: "14px 0" }} />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  color: "var(--red)",
                }}
              >
                ${total.toFixed(2)}
              </span>
            </div>

            {shipping > 0 && (
              <div
                style={{
                  borderLeft: "2px solid var(--red)",
                  paddingLeft: 10,
                  marginBottom: 16,
                  fontSize: 12,
                  color: "var(--mid)",
                }}
              >
                Add ${(500 - subtotal).toFixed(2)} more for free shipping
              </div>
            )}

            <button
              className="btn-dark"
              onClick={() => onNavigate("checkout")}
              style={{
                width: "100%",
                padding: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              Checkout <ArrowRightIcon size={14} />
            </button>

            <div
              style={{
                marginTop: 16,
                display: "flex",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 10, color: "var(--muted)" }}>🔒 Secure</span>
              <span style={{ fontSize: 10, color: "var(--muted)" }}>↩ 30-day returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
