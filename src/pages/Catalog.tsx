import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Loader2, Plus, Star, Sprout, Zap } from "lucide-react";
import { useCart } from "../lib/CartContext";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";

const categories = ["All", "Indoor", "Outdoor", "Rare", "Succulents", "Supplies"];

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setLoading(true);
    const q = activeCategory === "All" 
      ? collection(db, "products")
      : query(collection(db, "products"), where("category", "==", activeCategory));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const p = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(p);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [activeCategory]);

  useEffect(() => {
    if (searchParams.get("focusSearch") === "1") {
      const input = document.getElementById("catalog-search") as HTMLInputElement | null;
      input?.focus();
    }
  }, [searchParams]);

  const handleBuyNow = (product: any) => {
    clearCart(); // Clear cart for single item purchase
    addToCart(product);
    navigate("/checkout");
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <header className="mb-20">
          <h1 className="serif text-6xl font-bold text-forest tracking-tight mb-6">Plant Boutique</h1>
          <p className="text-sage max-w-xl text-lg leading-relaxed font-medium">Discover uniquely curated plants and essential supplies, delivered with care from our greenhouse to your door.</p>
        </header>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-8 mb-16 items-center justify-between">
          <div className="flex bg-white p-2 rounded-[24px] shadow-sm border border-stone/50 w-full md:w-auto overflow-x-auto no-scrollbar">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-8 py-3 rounded-[16px] text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === c ? "bg-forest text-white shadow-xl shadow-forest/20" : "text-sage hover:text-forest"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-sage group-focus-within:text-forest transition-colors" size={18} />
            <input
              id="catalog-search"
              type="text"
              placeholder="SEARCH CATALOG..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone/50 rounded-full pl-14 pr-6 h-14 text-xs font-bold tracking-widest text-forest focus:ring-2 focus:ring-moss/30 transition-all outline-none"
            />
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 text-sage gap-6">
            <Loader2 className="animate-spin" size={48} />
            <p className="font-bold uppercase tracking-widest text-xs">Curating Collection...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-white rounded-[40px] p-5 border border-stone/30 hover:shadow-2xl hover:shadow-forest/10 transition-all duration-700"
                >
                  <div className="relative h-72 rounded-[32px] rounded-bl-none overflow-hidden mb-6 bg-stone/10">
                    <img
                      src={product.image || product.imageURL}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Star size={12} className="text-moss fill-moss" />
                      <span className="text-[10px] font-bold text-forest uppercase tracking-widest">{product.rating || "5.0"}</span>
                    </div>
                  </div>
                  <div className="px-2 pb-2">
                    <div className="text-[10px] font-bold text-moss uppercase tracking-[0.25em] mb-3">{product.category}</div>
                    <h3 className="serif text-2xl font-bold text-forest mb-6 group-hover:text-sage transition-colors">{product.name}</h3>
                    <div className="flex flex-col gap-4 border-t border-stone/30 pt-4">
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-forest">${product.price}</div>
                        <div className="text-[10px] font-bold text-sage uppercase tracking-widest">{product.stock} in stock</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-stone text-forest h-12 rounded-full text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-all hover:bg-stone/50"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => handleBuyNow(product)}
                          className="bg-forest text-white h-12 rounded-full text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-all hover:bg-moss hover:text-forest flex items-center justify-center gap-2 group/btn"
                        >
                          <Zap size={14} className="fill-current group-hover/btn:animate-pulse" />
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 text-sage gap-6">
            <Sprout size={48} className="opacity-20" />
            <p className="font-bold uppercase tracking-widest text-xs">No specimens match your search.</p>
            <button onClick={() => {setActiveCategory("All"); setSearchQuery("");}} className="text-moss font-bold mt-4 uppercase tracking-widest text-[10px] border-b border-moss">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
