import { Link } from "react-router-dom";
import { ShoppingCart, User, Leaf, Search, Menu, X, BrainCircuit } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../lib/AuthContext";
import { useCart } from "../lib/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loginWithGoogle, logout, loading } = useAuth();
  const { items } = useCart();

  const navLinks = [
    { name: "Nursery", href: "/catalog" },
    { name: "Services", href: "/marketplace" },
    { name: "AI Care", href: "/ai-care" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/50 backdrop-blur-md border-b border-stone/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-forest rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-moss rounded-full"></div>
              </div>
              <span className="text-xl font-bold text-forest tracking-tight uppercase">GreenNest</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-xs font-bold text-forest uppercase tracking-[0.2em] hover:text-moss transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/catalog?focusSearch=1"
              aria-label="Search catalog"
              className="w-10 h-10 rounded-full border border-stone flex items-center justify-center text-forest hover:bg-stone/20 transition-colors"
            >
              <Search size={18} />
            </Link>
            <Link to="/cart" className="px-5 h-10 rounded-full bg-forest text-white text-[10px] font-bold flex items-center tracking-widest relative hover:bg-forest/90 transition-colors">
              CART ({items.length})
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to="/profile"
                  className="flex items-center gap-2 bg-stone/30 px-5 h-10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-stone/50 transition-colors"
                >
                  {user.displayName.split(" ")[0]}
                </Link>
                <button 
                  onClick={logout}
                  className="text-[10px] font-bold text-sage uppercase tracking-widest hover:text-forest transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={loginWithGoogle}
                disabled={loading}
                className="bg-forest text-white px-6 h-10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-forest/90 transition-all shadow-md shadow-forest/10"
              >
                {loading ? "..." : "Login"}
              </button>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-neutral-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-neutral-200 px-4 pt-2 pb-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-neutral-900 border-b border-neutral-50 pb-2"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-4 pt-2">
              <button 
                onClick={loginWithGoogle} 
                disabled={loading}
                className="flex-1 bg-forest text-white py-3 rounded-xl font-medium"
              >
                {loading ? "..." : "Login"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
