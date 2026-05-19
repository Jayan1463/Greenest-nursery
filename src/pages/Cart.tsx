import { useCart } from "../lib/CartContext";
import { useAuth } from "../lib/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { toast } from "sonner";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (!user) {
      toast.error("Please login to complete your order");
      return;
    }
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-cream">
        <div className="w-24 h-24 bg-stone/20 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={48} className="text-forest" />
        </div>
        <h2 className="serif text-4xl font-bold text-forest mb-4">Your nest is empty</h2>
        <p className="text-sage mb-10 font-medium">Seems like you haven't added any botanical wonders yet.</p>
        <Link 
          to="/catalog" 
          className="bg-forest text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-moss hover:text-forest transition-all"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <header className="mb-20">
          <h1 className="serif text-6xl font-bold text-forest tracking-tight mb-6">Shopping Nest</h1>
          <p className="text-sage max-w-xl text-lg leading-relaxed font-medium">Review your selected pieces of living art before they ship to your sanctuary.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="space-y-8">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white p-6 rounded-[32px] border border-stone/30 flex gap-8 items-center group hover:shadow-xl hover:shadow-forest/5 transition-all"
                  >
                    <div className="w-32 h-32 rounded-[24px] overflow-hidden shrink-0 bg-stone/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="serif text-2xl font-bold text-forest mb-1">{item.name}</h3>
                      <p className="text-moss font-bold text-xs uppercase tracking-widest mb-4">${item.price.toFixed(2)} / unit</p>
                      
                      <div className="flex items-center gap-6">
                        <div className="flex items-center bg-stone/20 rounded-full p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone hover:text-red-800 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-forest">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-forest rounded-[40px] p-10 text-white sticky top-32">
              <h2 className="serif text-3xl font-bold mb-10">Order Summary</h2>
              
              <div className="space-y-6 text-sm font-medium mb-10">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="opacity-60 uppercase tracking-widest text-[10px]">Subtotal</span>
                  <span className="text-lg">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="opacity-60 uppercase tracking-widest text-[10px]">Shipping</span>
                  <span className="text-lg text-moss">Free</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="opacity-60 uppercase tracking-widest text-[10px]">Estimated Tax</span>
                  <span className="text-lg">${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-4">
                  <span className="font-bold text-moss uppercase tracking-widest text-[10px]">Total Ritual Cost</span>
                  <span className="text-3xl font-bold">${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-moss text-forest h-16 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white transition-all shadow-2xl shadow-moss/20 group"
              >
                Begin Checkout <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="mt-8 text-[10px] text-center opacity-40 uppercase tracking-[0.2em] font-bold">
                Secure encryption enabled
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
