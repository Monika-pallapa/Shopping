import { useState } from "react";
import { useCart } from "../context/CartContext";
import { CARD_BG } from "../data/products";
import {
  ArrowRightIcon, ArrowLeftIcon, CheckIcon,
  CardIcon, PhoneIcon, TruckIcon,
} from "../components/Icons";

/* ── Step indicator ── */
function StepBar({ current }) {
  const steps = ["Information", "Payment", "Review"];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        maxWidth: 360,
        margin: "0 auto 44px",
      }}
    >
      {steps.map((label, i) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : undefined }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: `1px solid ${current >= i + 1 ? "var(--text)" : "var(--line)"}`,
                background: current > i + 1 ? "var(--text)" : current === i + 1 ? "var(--off)" : "var(--white)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 600,
                color: current > i + 1 ? "#fff" : "var(--text)",
                fontFamily: "'Jost', sans-serif",
                transition: "all 0.3s",
              }}
            >
              {current > i + 1 ? <CheckIcon size={11} /> : i + 1}
            </div>
            <span
              style={{
                fontSize: 9,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 500,
                color: current === i + 1 ? "var(--text)" : "var(--muted)",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </span>
          </div>

          {i < 2 && (
            <div
              className={`step-line${current > i + 1 ? " done" : ""}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Form field ── */
function Field({ label, name, value, onChange, error, placeholder, type = "text" }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontWeight: 500,
          marginBottom: 6,
          color: "var(--mid)",
        }}
      >
        {label}
      </label>
      <input
        className="input-field"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        style={{
          padding: "10px 12px",
          borderColor: error ? "var(--red)" : undefined,
        }}
      />
      {error && (
        <p style={{ color: "var(--red)", fontSize: 10, marginTop: 3, letterSpacing: "0.04em" }}>
          {error}
        </p>
      )}
    </div>
  );
}

function Checkout({ onNavigate }) {
  const { cart, subtotal, tax, shipping, total, clearCart } = useCart();

  const [step, setStep]   = useState(1);
  const [payMethod, setPayMethod] = useState("card");
  const [busy, setBusy]   = useState(false);

  const [form, setForm]   = useState({
    name: "", email: "", phone: "",
    address: "", city: "", zip: "",
  });
  const [errors, setErrors] = useState({});

  const handleField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())                                e.name    = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email   = "Valid email required";
    if (!form.phone.match(/^\d{7,}/))                    e.phone   = "Valid phone required";
    if (!form.address.trim())                             e.address = "Required";
    if (!form.city.trim())                                e.city    = "Required";
    if (!form.zip.trim())                                 e.zip     = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlace = () => {
    if (!validate()) return;
    setBusy(true);
    setTimeout(() => {
      clearCart();
      onNavigate("success");
    }, 1600);
  };

  const paymentMethods = [
    { id: "card", label: "Credit / Debit Card", Icon: CardIcon },
    { id: "upi",  label: "UPI Payment",         Icon: PhoneIcon },
    { id: "cod",  label: "Cash on Delivery",    Icon: TruckIcon },
  ];

  const summaryRows = [
    ["Subtotal", `$${subtotal.toFixed(2)}`],
    ["Tax",      `$${tax.toFixed(2)}`],
    ["Shipping", shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`],
  ];

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "36px 32px 60px" }}>

        <StepBar current={step} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 24, alignItems: "start" }}>

          {/* ── Form panel ── */}
          <div style={{ border: "1px solid var(--line)", padding: 28, borderRadius: 4 }}>

            {/* Step 1 – Customer info */}
            {step === 1 && (
              <div className="anim-fade-in">
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 500, marginBottom: 22 }}>
                  Customer Information
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <Field label="Full Name"       name="name"    value={form.name}    onChange={handleField} error={errors.name}    placeholder="Jane Smith" />
                  <Field label="Email Address"   name="email"   value={form.email}   onChange={handleField} error={errors.email}   placeholder="jane@email.com" type="email" />
                  <Field label="Phone Number"    name="phone"   value={form.phone}   onChange={handleField} error={errors.phone}   placeholder="+1 234 567 8900" />
                  <Field label="City"            name="city"    value={form.city}    onChange={handleField} error={errors.city}    placeholder="New York" />
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field label="Street Address" name="address" value={form.address} onChange={handleField} error={errors.address} placeholder="123 Elm Street, Apt 4B" />
                  </div>
                  <Field label="ZIP / Postal Code" name="zip"  value={form.zip}     onChange={handleField} error={errors.zip}     placeholder="10001" />
                </div>
                <button
                  className="btn-dark"
                  onClick={() => { if (validate()) setStep(2); }}
                  style={{ marginTop: 20, padding: "11px 24px", display: "flex", alignItems: "center", gap: 7 }}
                >
                  Continue <ArrowRightIcon size={14} />
                </button>
              </div>
            )}

            {/* Step 2 – Payment */}
            {step === 2 && (
              <div className="anim-fade-in">
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 500, marginBottom: 22 }}>
                  Payment Method
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
                  {paymentMethods.map(({ id, label, Icon }) => (
                    <div
                      key={id}
                      className={`radio-card${payMethod === id ? " selected" : ""}`}
                      onClick={() => setPayMethod(id)}
                      style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 16px" }}
                    >
                      <span style={{ color: payMethod === id ? "var(--text)" : "var(--muted)" }}>
                        <Icon size={18} />
                      </span>
                      <span style={{ fontSize: 13, color: "var(--text)", flex: 1, fontWeight: 400 }}>{label}</span>
                      <div
                        style={{
                          width: 14, height: 14, borderRadius: "50%",
                          border: `1px solid ${payMethod === id ? "var(--text)" : "var(--line)"}`,
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                        }}
                      >
                        {payMethod === id && (
                          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--text)" }} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card fields */}
                {payMethod === "card" && (
                  <div
                    className="anim-fade-in"
                    style={{ background: "var(--off)", padding: 14, marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, borderRadius: 4 }}
                  >
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "block", marginBottom: 6, color: "var(--mid)" }}>Card Number</label>
                      <input className="input-field" placeholder="1234 5678 9012 3456" style={{ padding: "10px 12px" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "block", marginBottom: 6, color: "var(--mid)" }}>Expiry</label>
                      <input className="input-field" placeholder="MM / YY" style={{ padding: "10px 12px" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "block", marginBottom: 6, color: "var(--mid)" }}>CVV</label>
                      <input className="input-field" placeholder="•••" style={{ padding: "10px 12px" }} />
                    </div>
                  </div>
                )}

                {payMethod === "upi" && (
                  <div className="anim-fade-in" style={{ background: "var(--off)", padding: 14, marginBottom: 16, borderRadius: 4 }}>
                    <label style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "block", marginBottom: 6, color: "var(--mid)" }}>UPI ID</label>
                    <input className="input-field" placeholder="yourname@upi" style={{ padding: "10px 12px" }} />
                  </div>
                )}

                {payMethod === "cod" && (
                  <div
                    className="anim-fade-in"
                    style={{ borderLeft: "2px solid var(--text)", paddingLeft: 12, marginBottom: 16 }}
                  >
                    <p style={{ fontSize: 13, color: "var(--mid)", lineHeight: 1.7, fontWeight: 300 }}>
                      Pay in cash upon delivery. No advance payment required.
                    </p>
                  </div>
                )}

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-outline" onClick={() => setStep(1)} style={{ padding: "10px 18px", display: "flex", alignItems: "center", gap: 5 }}>
                    <ArrowLeftIcon size={13} /> Back
                  </button>
                  <button className="btn-dark" onClick={() => setStep(3)} style={{ flex: 1, padding: "11px", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
                    Review Order <ArrowRightIcon size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 – Review */}
            {step === 3 && (
              <div className="anim-fade-in">
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 500, marginBottom: 22 }}>
                  Review Order
                </h2>

                {/* Delivery address */}
                <div style={{ marginBottom: 18 }}>
                  <p className="section-label" style={{ marginBottom: 8 }}>Deliver to</p>
                  <div style={{ background: "var(--off)", border: "1px solid var(--line)", padding: "12px 14px", borderRadius: 3 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{form.name}</p>
                    <p style={{ fontSize: 12, color: "var(--muted)", fontWeight: 300 }}>{form.address}, {form.city} {form.zip}</p>
                    <p style={{ fontSize: 12, color: "var(--muted)", fontWeight: 300 }}>{form.phone} · {form.email}</p>
                  </div>
                </div>

                {/* Items */}
                <div style={{ marginBottom: 22 }}>
                  <p className="section-label" style={{ marginBottom: 8 }}>Items ({cart.length})</p>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 13,
                        padding: "7px 0",
                        borderBottom: "1px solid var(--line)",
                      }}
                    >
                      <span>
                        {item.name}{" "}
                        <span style={{ color: "var(--muted)" }}>×{item.qty}</span>
                      </span>
                      <span style={{ fontWeight: 500 }}>
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-outline" onClick={() => setStep(2)} style={{ padding: "10px 18px", display: "flex", alignItems: "center", gap: 5 }}>
                    <ArrowLeftIcon size={13} /> Back
                  </button>
                  <button
                    className="btn-red"
                    onClick={handlePlace}
                    disabled={busy}
                    style={{
                      flex: 1,
                      padding: "11px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 7,
                    }}
                  >
                    {busy ? (
                      <><span className="spinner" /> Processing…</>
                    ) : (
                      <>Place Order · ${total.toFixed(2)}</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ── Order summary sidebar ── */}
          <div
            style={{
              background: "var(--off)",
              border: "1px solid var(--line)",
              padding: 20,
              position: "sticky",
              top: 70,
              borderRadius: 4,
            }}
          >
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 500, marginBottom: 16 }}>
              Summary
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: 9, alignItems: "center" }}>
                  <div
                    style={{
                      width: 36, height: 36,
                      background: CARD_BG[item.id % CARD_BG.length],
                      flexShrink: 0, borderRadius: 3, overflow: "hidden",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 11, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: 10, color: "var(--muted)" }}>×{item.qty}</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ height: 1, background: "var(--line)", margin: "12px 0" }} />

            {summaryRows.map(([label, value]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 7 }}>
                <span style={{ color: "var(--muted)" }}>{label}</span>
                <span style={{ fontWeight: 500, color: value === "Free" ? "var(--green)" : "var(--text)" }}>
                  {value}
                </span>
              </div>
            ))}

            <div style={{ height: 1, background: "var(--line)", margin: "10px 0" }} />

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>Total</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 600, color: "var(--red)" }}>
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
