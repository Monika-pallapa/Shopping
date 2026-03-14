import { useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

/* ── Toast container ── */
function ToastContainer() {
  const { toasts } = useCart();
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          {t.msg}
        </div>
      ))}
    </div>
  );
}

/* ── Inner app (needs CartProvider) ── */
function AppInner() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home":     return <Home     onNavigate={setPage} />;
      case "products": return <Products onNavigate={setPage} />;
      case "cart":     return <Cart     onNavigate={setPage} />;
      case "checkout": return <Checkout onNavigate={setPage} />;
      case "success":  return <OrderSuccess onNavigate={setPage} />;
      default:         return <Home     onNavigate={setPage} />;
    }
  };

  return (
    <>
      <Navbar page={page} onNavigate={setPage} />
      <main key={page} className="anim-fade-in">
        {renderPage()}
      </main>
      <ToastContainer />
    </>
  );
}

/* ── Root ── */
function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}

export default App;
