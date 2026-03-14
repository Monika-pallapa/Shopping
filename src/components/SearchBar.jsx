import { SearchIcon, CloseIcon } from "./Icons";

function SearchBar({ value, onChange, placeholder = "Search products…" }) {
  return (
    <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
      <span
        style={{
          position: "absolute",
          left: 11,
          top: "50%",
          transform: "translateY(-50%)",
          color: "var(--muted)",
          pointerEvents: "none",
          display: "flex",
        }}
      >
        <SearchIcon size={15} />
      </span>

      <input
        className="input-field"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ padding: "10px 36px 10px 34px" }}
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="btn-ghost"
          style={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--muted)",
          }}
          aria-label="Clear search"
        >
          <CloseIcon size={14} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
