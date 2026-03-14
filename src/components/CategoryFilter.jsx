import { CATEGORIES } from "../data/products";
import { ChevronIcon } from "./Icons";

function CategoryFilter({ active, onChange, sort, onSortChange }) {
  return (
    <div
      className="hscroll"
      style={{
        display: "flex",
        gap: 28,
        borderBottom: "1px solid var(--line)",
        alignItems: "flex-end",
      }}
    >
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`cat-tab${active === cat ? " active" : ""}`}
        >
          {cat}
        </button>
      ))}

      {/* Sort selector pushed to the right */}
      <div
        style={{
          marginLeft: "auto",
          position: "relative",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          paddingBottom: 1,
        }}
      >
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          style={{
            appearance: "none",
            background: "transparent",
            border: "none",
            borderBottom: "1.5px solid transparent",
            color: "var(--muted)",
            fontFamily: "'Jost', sans-serif",
            fontSize: 11,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            cursor: "pointer",
            padding: "4px 24px 4px 8px",
            outline: "none",
            transition: "color 0.2s",
          }}
          onMouseOver={(e) => (e.target.style.color = "var(--text)")}
          onMouseOut={(e) => (e.target.style.color = "var(--muted)")}
        >
          <option value="default">Sort</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
          <option value="rating">Rating</option>
        </select>
        <span
          style={{
            position: "absolute",
            right: 4,
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            color: "var(--muted)",
          }}
        >
          <ChevronIcon size={12} />
        </span>
      </div>
    </div>
  );
}

export default CategoryFilter;
