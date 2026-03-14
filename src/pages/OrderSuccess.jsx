import { useState, useEffect, useRef } from "react";
import { CheckIcon, ArrowRightIcon } from "../components/Icons";

/* ── Confetti ── */
function Confetti() {
  const COLORS = ["#c0392b", "#e8dcc8", "#2d6a4f", "#1c1c1c", "#d4b896", "#888"];
  const pieces = [...Array(40)].map((_, i) => ({
    id:    i,
    x:     Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 1.5,
    dur:   2 + Math.random() * 2,
    size:  5 + Math.random() * 8,
    round: Math.random() > 0.5,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left:             `${p.x}%`,
            top:              0,
            width:            p.size,
            height:           p.size,
            background:       p.color,
            borderRadius:     p.round ? "50%" : "1px",
            animationDelay:   `${p.delay}s`,
            animationDuration:`${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

function OrderSuccess({ onNavigate }) {
  const [visible, setVisible] = useState(false);
  const orderId = useRef(`FM-${Date.now().toString().slice(-8)}`);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const timeline = [
    { icon: "📦", title: "Processing", desc: "Confirmed" },
    { icon: "🚚", title: "Shipping",   desc: "Within 24h" },
    { icon: "🏠", title: "Delivery",   desc: "3–5 days" },
  ];

  if (!visible) return <div className="page-wrapper" />;

  return (
    <>
      <Confetti />
      <div className="page-wrapper">
        <div
          style={{
            maxWidth: 500,
            margin: "0 auto",
            padding: "80px 32px",
            textAlign: "center",
          }}
        >
          {/* Check circle */}
          <div className="success-circle">
            <CheckIcon size={30} />
          </div>

          <h1
            className="anim-fade-up"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
              fontWeight: 400,
              fontStyle: "italic",
              marginBottom: 10,
            }}
          >
            Order Confirmed
          </h1>

          <p
            className="anim-fade-up delay-1"
            style={{
              color: "var(--muted)",
              fontSize: 13,
              marginBottom: 8,
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            Thank you for your purchase. Your order is being prepared.
          </p>

          {/* Order ID badge */}
          <div
            className="anim-fade-up delay-2"
            style={{
              display: "inline-block",
              border: "1px solid var(--line)",
              padding: "7px 20px",
              margin: "14px 0 32px",
              borderRadius: 2,
            }}
          >
            <span
              style={{
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              Order{" "}
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "var(--text)",
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
              }}
            >
              {orderId.current}
            </span>
          </div>

          {/* Timeline */}
          <div
            className="anim-fade-up delay-3"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 1,
              border: "1px solid var(--line)",
              marginBottom: 36,
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            {timeline.map(({ icon, title, desc }, i) => (
              <div
                key={title}
                style={{
                  background: "var(--off)",
                  padding: "18px 10px",
                  borderRight: i < 2 ? "1px solid var(--line)" : undefined,
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 7 }}>{icon}</div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 3,
                  }}
                >
                  {title}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 300 }}>{desc}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div
            className="anim-fade-up delay-4"
            style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}
          >
            <button
              className="btn-dark"
              onClick={() => onNavigate("products")}
              style={{
                padding: "11px 26px",
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              Continue Shopping <ArrowRightIcon size={14} />
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate("home")}
              style={{ padding: "11px 20px" }}
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default OrderSuccess;
