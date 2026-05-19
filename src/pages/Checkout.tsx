import { useState, useEffect } from "react";
import { useCart } from "../lib/CartContext";
import { useAuth } from "../lib/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { CreditCard, MapPin, Phone, Mail, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { toast } from "sonner";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    cardName: user?.displayName || "",
    cardNumber: "4242 4242 4242 4242",
    expiry: "12/26",
    cvc: "123"
  });

  useEffect(() => {
    if (items.length === 0 && !success) {
      navigate("/cart");
    }
  }, [items, navigate, success]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to complete your order");
      return;
    }

    if (!formData.address || !formData.phone) {
      toast.error("Please fill in shipping details");
      return;
    }

    setLoading(true);
    try {
      // 1. Process payment simulation
      await new Promise(r => setTimeout(r, 2000));

      // 2. Create Order in Firestore
      const orderData = {
        customerId: user.uid,
        customerName: formData.cardName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        items,
        totalAmount: total * 1.08,
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
        status: "processing",
        createdAt: serverTimestamp(),
      };

      const orderRef = await addDoc(collection(db, "orders"), orderData);

      // 3. Trigger Notifications via Server
      try {
        await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: orderRef.id,
            email: formData.email,
            phone: formData.phone,
            total: (total * 1.08).toFixed(2),
            customerName: formData.cardName
          })
        });
      } catch (notifyError) {
        console.warn("Notification simulation failed:", notifyError);
      }

      setSuccess(true);
      clearCart();
      toast.success("Order confirmed!");
    } catch (error) {
      console.error(error);
      toast.error("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[48px] shadow-2xl border border-stone/20 text-center max-w-lg"
        >
          <div className="w-24 h-24 bg-moss/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} className="text-forest" />
          </div>
          <h2 className="serif text-4xl font-bold text-forest mb-4">Nature is calling!</h2>
          <p className="text-sage mb-8 font-medium italic leading-relaxed">
            Your order has been placed successfully. Check your phone and email for the confirmation rituals.
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => navigate("/profile")} 
              className="w-full bg-forest text-white py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-moss hover:text-forest transition-all"
            >
              View Order History
            </button>
            <button 
              onClick={() => navigate("/catalog")} 
              className="w-full bg-stone/20 text-forest py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-stone/40 transition-all"
            >
              Back to Catalog
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <button 
          onClick={() => navigate("/cart")}
          className="flex items-center gap-2 text-sage hover:text-forest font-bold text-xs uppercase tracking-widest mb-12 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Nest
        </button>

        <h1 className="serif text-5xl font-bold text-forest mb-16 tracking-tight">Finalizing Ritual</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <form onSubmit={handlePayment} className="space-y-10">
              <section className="bg-white p-8 rounded-[32px] border border-stone/30 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <MapPin size={20} className="text-forest" />
                  <h2 className="serif text-2xl font-bold text-forest">Shipping Sanctuary</h2>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Full Address</label>
                    <input 
                      type="text" name="address" required value={formData.address} onChange={handleInputChange}
                      className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                      placeholder="123 Botanical Lane"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">City</label>
                      <input 
                        type="text" name="city" required value={formData.city} onChange={handleInputChange}
                        className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                        placeholder="Greenville"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Zip Code</label>
                      <input 
                        type="text" name="zipCode" required value={formData.zipCode} onChange={handleInputChange}
                        className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                        placeholder="12345"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white p-8 rounded-[32px] border border-stone/30 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <Phone size={20} className="text-forest" />
                  <h2 className="serif text-2xl font-bold text-forest">Communication Links</h2>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Phone Number (for SMS confirmation)</label>
                    <input 
                      type="tel" name="phone" required value={formData.phone} onChange={handleInputChange}
                      className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Email Address</label>
                    <input 
                      type="email" name="email" required value={formData.email} onChange={handleInputChange}
                      className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                      placeholder="nature@lover.com"
                    />
                  </div>
                </div>
              </section>

              <section className="bg-white p-8 rounded-[32px] border border-stone/30 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <CreditCard size={20} className="text-forest" />
                  <h2 className="serif text-2xl font-bold text-forest">Payment Ritual</h2>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Name on Card</label>
                    <input 
                      type="text" name="cardName" required value={formData.cardName} onChange={handleInputChange}
                      className="w-full bg-stone/10 border border-stone/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-moss outline-none transition-all placeholder:text-stone/50 font-medium"
                    />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Card Number</label>
                    <input 
                      type="text" name="cardNumber" readOnly value={formData.cardNumber}
                      className="w-full bg-stone/5 border border-stone/20 rounded-2xl px-6 py-4 font-mono text-sm tracking-widest cursor-not-allowed"
                    />
                    <div className="absolute right-4 bottom-4 text-[10px] font-bold text-sage">SECURE MOCK</div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">Expiry Date</label>
                      <input 
                        type="text" name="expiry" readOnly value={formData.expiry}
                        className="w-full bg-stone/5 border border-stone/20 rounded-2xl px-6 py-4 font-mono text-sm cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2 block">CVC</label>
                      <input 
                        type="text" name="cvc" readOnly value={formData.cvc}
                        className="w-full bg-stone/5 border border-stone/20 rounded-2xl px-6 py-4 font-mono text-sm cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-forest text-white h-20 rounded-full font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-4 hover:bg-moss hover:text-forest transition-all shadow-xl shadow-forest/20 disabled:opacity-50"
              >
                {loading ? <Loader2 size={24} className="animate-spin" /> : "Complete Transaction"}
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-32 h-fit"
          >
            <div className="bg-forest rounded-[48px] p-10 text-white shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-moss/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
              
              <h2 className="serif text-3xl font-bold mb-10 relative">Order Ritual Summary</h2>
              
              <div className="space-y-6 mb-10 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar relative">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-sm tracking-tight">{item.name}</p>
                        <p className="text-[10px] uppercase tracking-widest opacity-60">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-bold text-moss">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-8 relative">
                <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-60 font-bold">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-60 font-bold">
                  <span>Standard Shipping</span>
                  <span className="text-moss">FREE</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-60 font-bold">
                  <span>Tax (8%)</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-6 mt-4 border-t border-white/20">
                  <span className="serif text-2xl font-bold">Total Ritual Cost</span>
                  <span className="serif text-3xl font-bold text-moss">${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-12 bg-white/5 p-6 rounded-3xl border border-white/10 relative">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 size={16} className="text-moss" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-moss">Notification Sequence</p>
                </div>
                <p className="text-xs text-stone leading-relaxed opacity-80">
                  Upon completion, a digital manuscript will be sent to your inbox and a signal to your personal device.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
