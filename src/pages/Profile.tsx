import { useAuth } from "../lib/AuthContext";
import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import { User, MapPin, Package, Calendar, Settings, ShieldCheck, Loader2 } from "lucide-react";
import { motion } from "motion/react";

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "settings">("overview");
  const [profileData, setProfileData] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const d = await getDoc(doc(db, "users", user.uid));
        if (d.exists()) setProfileData(d.data());
      };
      
      const fetchOrders = async () => {
        setLoadingOrders(true);
        const q = query(collection(db, "orders"), where("customerId", "==", user.uid));
        const snap = await getDocs(q);
        setOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoadingOrders(false);
      };

      fetchProfile();
      fetchOrders();
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-white rounded-[60px] p-8 lg:p-16 border border-stone/30 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-moss/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
          
          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            {/* Sidebar */}
            <div className="lg:w-80 shrink-0">
              <div className="flex flex-col items-center lg:items-start mb-12">
                <div className="w-32 h-32 rounded-[48px] bg-stone/20 overflow-hidden mb-6 card-shadow border-4 border-white">
                  <img src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} alt={user.displayName} className="w-full h-full object-cover" />
                </div>
                <h1 className="serif text-4xl font-bold text-forest mb-2">{user.displayName}</h1>
                <p className="text-moss font-bold text-[10px] uppercase tracking-[0.3em]">{user.role}</p>
              </div>

              <nav className="flex flex-col gap-4">
                {[
                  { id: "overview", label: "Sanctuary Overview", icon: User },
                  { id: "orders", label: "Botanical Orders", icon: Package },
                  { id: "settings", label: "Care Settings", icon: Settings },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-4 px-8 py-5 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${
                      activeTab === tab.id 
                        ? "bg-forest text-white shadow-xl shadow-forest/10" 
                        : "text-sage hover:bg-stone/20"
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </button>
                ))}
                <button 
                  onClick={logout}
                  className="flex items-center gap-4 px-8 py-5 rounded-full font-bold text-xs uppercase tracking-widest text-red-800 hover:bg-red-50 transition-all mt-8"
                >
                  Terminate Session
                </button>
              </nav>
            </div>

            {/* Content Area */}
            <div className="flex-grow">
              <div className="bg-stone/10 rounded-[48px] p-10 h-full">
                {activeTab === "overview" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="serif text-3xl font-bold text-forest mb-8">Personal Archive</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-white p-8 rounded-[32px] border border-stone/20">
                        <p className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2">Authenticated Email</p>
                        <p className="text-lg font-medium text-forest">{user.email}</p>
                      </div>
                      <div className="bg-white p-8 rounded-[32px] border border-stone/20">
                        <p className="text-[10px] font-bold text-moss uppercase tracking-widest mb-2">Member Since</p>
                        <p className="text-lg font-medium text-forest">May 2026</p>
                      </div>
                      <div className="bg-white p-8 rounded-[32px] border border-stone/20 col-span-1 md:col-span-2">
                        <p className="text-[10px] font-bold text-moss uppercase tracking-widest mb-4">Saved Sanctuaries</p>
                        <div className="flex items-center gap-3 text-sage">
                          <MapPin size={18} />
                          <span className="font-medium">No botanical addresses saved yet.</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "orders" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="serif text-3xl font-bold text-forest mb-8">Order History</h2>
                    {loadingOrders ? (
                      <div className="flex justify-center py-20"><Loader2 className="animate-spin text-forest" /></div>
                    ) : orders.length > 0 ? (
                      <div className="space-y-6">
                        {orders.map((order) => (
                          <div key={order.id} className="bg-white p-6 rounded-[32px] border border-stone/20 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <p className="text-[10px] font-bold text-moss uppercase tracking-widest">Order ID: {order.id.slice(-8).toUpperCase()}</p>
                                <p className="text-sm text-sage">{new Date(order.createdAt?.seconds * 1000).toLocaleDateString()}</p>
                              </div>
                              <span className="bg-stone px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-forest">
                                {order.status}
                              </span>
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                              {order.items.map((item: any, idx: number) => (
                                <div key={idx} className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-stone/10 border border-stone/20">
                                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                              ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-stone/10 flex justify-between items-center font-bold">
                              <span className="text-forest">Total Amount</span>
                              <span className="text-lg text-forest">${order.totalAmount.toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-center">
                        <Package size={64} className="text-stone mb-8 opacity-20" />
                        <h2 className="serif text-2xl font-bold text-forest mb-2">No history to report</h2>
                        <p className="text-sage font-medium">Your order history is currently as clear as a morning dew.</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === "settings" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="serif text-3xl font-bold text-forest mb-8">Care Preferences</h2>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-6 bg-white rounded-[24px] border border-stone/20">
                        <div>
                          <p className="font-bold text-forest text-sm">Two-Factor Authentication</p>
                          <p className="text-xs text-sage">Enhance your sanctuary’s security protocols.</p>
                        </div>
                        <ShieldCheck className="text-moss" />
                      </div>
                      <div className="flex items-center justify-between p-6 bg-white rounded-[24px] border border-stone/20">
                        <div>
                          <p className="font-bold text-forest text-sm">Horticultural Notifications</p>
                          <p className="text-xs text-sage">Receive ritual reminders and market updates.</p>
                        </div>
                        <div className="w-12 h-6 bg-moss rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
