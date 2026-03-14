import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import PRODUCTS from "../data/products";
import { ArrowRightIcon, BagIcon } from "../components/Icons";

function SkeletonCard() {
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        borderRadius: 4,
        overflow: "hidden",
        background: "var(--white)",
      }}
    >
      <div className="skeleton" style={{ height: 280 }} />
      <div style={{ padding: "18px 18px 22px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="skeleton" style={{ height: 10, width: "40%" }} />
        <div className="skeleton" style={{ height: 15, width: "80%" }} />
        <div className="skeleton" style={{ height: 11, width: "90%" }} />
        <div className="skeleton" style={{ height: 11, width: "65%" }} />
        <div className="skeleton" style={{ height: 36, marginTop: 8 }} />
      </div>
    </div>
  );
}

function Home({ onNavigate }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    ["1,200+",   "Products"],
    ["Free Ship","Over $500"],
    ["30-Day",   "Returns"],
    ["Crafted",  "With Care"],
  ];

  return (
    <div className="page-wrapper">

      {/* ── Hero ── */}
      <section
        style={{
          background: "var(--off)",
          borderBottom: "1px solid var(--line)",
          padding: "72px 32px 64px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 620, margin: "0 auto" }}>
          <p className="anim-fade-up section-label" style={{ marginBottom: 18 }}>
            Minimal Home
          </p>
          <h1
            className="anim-fade-up delay-1"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
              fontWeight: 400,
              lineHeight: 1.12,
              color: "var(--text)",
              marginBottom: 18,
              fontStyle: "italic",
            }}
          >
            Objects made to{" "}
            <span style={{ fontStyle: "normal", fontWeight: 600 }}>last</span>
          </h1>
          <p
            className="anim-fade-up delay-2"
            style={{
              fontSize: 14,
              color: "var(--muted)",
              lineHeight: 1.8,
              maxWidth: 400,
              margin: "0 auto 32px",
              fontWeight: 300,
            }}
          >
            A curated selection of pieces for the considered home — each chosen
            for beauty, function, and longevity.
          </p>
          <div
            className="anim-fade-up delay-3"
            style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}
          >
            <button
              className="btn-dark"
              onClick={() => onNavigate("products")}
              style={{
                padding: "12px 30px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Shop Collection <ArrowRightIcon size={14} />
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate("cart")}
              style={{
                padding: "12px 24px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <BagIcon size={16} /> View Cart
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats row ── */}
      <section
        style={{
          borderBottom: "1px solid var(--line)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        {stats.map(([value, label], i) => (
          <div
            key={label}
            className={`anim-fade-up delay-${i + 1}`}
            style={{
              padding: "24px 20px",
              textAlign: "center",
              borderRight: i < 3 ? "1px solid var(--line)" : undefined,
            }}
          >
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 20,
                fontWeight: 600,
                color: "var(--text)",
                marginBottom: 3,
              }}
            >
              {value}
            </div>
            <div className="section-label">{label}</div>
          </div>
        ))}
      </section>

      {/* ── Featured products ── */}
      <section
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "52px 32px 64px",
        }}
      >
        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderBottom: "1px solid var(--line)",
            paddingBottom: 16,
            marginBottom: 36,
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 6 }}>Products</p>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                fontWeight: 500,
                color: "var(--text)",
              }}
            >
              Our Products
            </h2>
            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, fontWeight: 300 }}>
              Have a good setup for your minimalist home
            </p>
          </div>
          <button
            onClick={() => onNavigate("products")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "'Jost', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            View all <ArrowRightIcon size={13} />
          </button>
        </div>

        {loading ? (
          <div className="product-grid">
            {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="product-grid">
            {PRODUCTS.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} delay={i * 0.07} />
            ))}
          </div>
        )}
      </section>

      {/* ── Quote banner ── */}
      <section
        style={{
          background: "var(--text)",
          padding: "52px 32px",
          textAlign: "center",
        }}
      >
        <p className="section-label" style={{ color: "rgba(255,255,255,.35)", marginBottom: 16 }}>
          Good Design
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,.9)",
            maxWidth: 640,
            margin: "0 auto",
          }}
        >
          "Design is not just what it looks like — design is how it works."
        </h2>
        <p
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,.3)",
            marginTop: 16,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          — Steve Jobs
        </p>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          padding: "28px 32px",
          borderTop: "1px solid var(--line)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          Forma<span style={{ color: "var(--red)" }}>.</span>
        </span>
        <span style={{ fontSize: 11, color: "var(--muted)" }}>
          © {new Date().getFullYear()} Forma — Minimal Living
        </span>
      </footer>
    </div>
  );
}

export default Home;
