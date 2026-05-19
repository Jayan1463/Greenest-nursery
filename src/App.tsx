import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Marketplace from "./pages/Marketplace";
import AICare from "./pages/AICare";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import { AuthProvider } from "./lib/AuthContext";
import { CartProvider } from "./lib/CartContext";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen bg-cream flex flex-col font-sans selection:bg-moss selection:text-forest">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/ai-care" element={<AICare />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
            <Footer />
            <Toaster position="bottom-right" richColors />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
