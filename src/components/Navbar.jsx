import { useState } from "react";
import CartIcon from "./CartIcon";
import { MenuIcon } from "./Icons";

function Navbar({ page, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { key: "home",     label: "Home" },
    { key: "products", label: "Products" },
  ];

  return (
    <nav className="navbar">
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
          height: 58,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => onNavigate("home")}
          style={{ cursor: "pointer" }}
          role="button"
          aria-label="Go to Home"
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: "0.03em",
              color: "var(--text)",
            }}
          >
            Forma<span style={{ color: "var(--red)" }}>.</span>
          </span>
        </div>

        {/* Desktop nav links */}
        <div
          className="hide-mobile"
          style={{ display: "flex", gap: 36 }}
        >
          {navLinks.map(({ key, label }) => (
            <span
              key={key}
              className={`nav-link${page === key ? " active" : ""}`}
              onClick={() => onNavigate(key)}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <CartIcon onClick={() => onNavigate("cart")} />

          {/* Mobile hamburger */}
          <button
            className="btn-ghost show-mobile"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{ padding: 4 }}
          >
            <MenuIcon size={20} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="anim-fade-up"
          style={{
            padding: "12px 32px 18px",
            borderTop: "1px solid var(--line)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {navLinks.map(({ key, label }) => (
            <span
              key={key}
              onClick={() => {
                onNavigate(key);
                setMobileOpen(false);
              }}
              style={{
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 500,
                color: page === key ? "var(--text)" : "var(--muted)",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
