import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import PRODUCTS from "../data/products";
import { ArrowRightIcon, ArrowLeftIcon } from "../components/Icons";

function SkeletonCard() {
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 4, overflow: "hidden", background: "var(--white)" }}>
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

const PER_PAGE = 8;

function Products() {
  const [search,  setSearch]  = useState("");
  const [category, setCategory] = useState("All Product");
  const [sort,    setSort]    = useState("default");
  const [loading, setLoading] = useState(true);
  const [page,    setPage]    = useState(1);

  // Simulate loading when filters change
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [category, sort]);

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [search, category, sort]);

  const filtered = PRODUCTS
    .filter((p) => category === "All Product" || p.category === category)
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "price-asc")  return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating")     return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="page-wrapper">

      {/* ── Page header ── */}
      <div
        style={{
          background: "var(--off)",
          borderBottom: "1px solid var(--line)",
          padding: "36px 32px 28px",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <p className="section-label anim-fade-up" style={{ marginBottom: 8 }}>
            Products
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <h1
                className="anim-fade-up delay-1"
                style={{
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 500,
                  color: "var(--text)",
                }}
              >
                Our Products
              </h1>
              <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, fontWeight: 300 }}>
                Have a good setup for your minimalist home
              </p>
            </div>
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px 60px" }}>

        {/* Category tabs + sort */}
        <div className="anim-fade-up" style={{ marginBottom: 0 }}>
          <CategoryFilter
            active={category}
            onChange={setCategory}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        {/* Count line */}
        <p
          style={{
            fontSize: 11,
            color: "var(--muted)",
            padding: "14px 0",
            letterSpacing: "0.03em",
          }}
        >
          {shown.length} of {filtered.length} products
        </p>

        {/* Grid */}
        {loading ? (
          <div className="product-grid">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : shown.length === 0 ? (
          <div
            className="anim-fade-in"
            style={{ padding: "80px 0", textAlign: "center", color: "var(--muted)" }}
          >
            <div style={{ fontSize: 32, marginBottom: 12 }}>∅</div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: 16,
              }}
            >
              No products found
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {shown.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} delay={i * 0.05} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div
            className="anim-fade-up"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
              marginTop: 40,
            }}
          >
            <button
              className="btn-outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: "7px 16px",
                display: "flex",
                alignItems: "center",
                gap: 5,
                opacity: page === 1 ? 0.4 : 1,
              }}
            >
              <ArrowLeftIcon size={13} /> Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                style={{
                  width: 32,
                  height: 32,
                  border: "1px solid",
                  cursor: "pointer",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 12,
                  borderRadius: 3,
                  borderColor: page === i + 1 ? "var(--text)" : "var(--line)",
                  background:  page === i + 1 ? "var(--text)" : "var(--white)",
                  color:       page === i + 1 ? "#fff" : "var(--text)",
                  transition: "all 0.15s",
                }}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn-outline"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: "7px 16px",
                display: "flex",
                alignItems: "center",
                gap: 5,
                opacity: page === totalPages ? 0.4 : 1,
              }}
            >
              Next <ArrowRightIcon size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
