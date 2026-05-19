import { useState, useEffect } from "react";
import { Star, MapPin, MessageSquare, Loader2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Marketplace() {
  const [experts, setExperts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "freelancers"), (snapshot) => {
      const e = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setExperts(e);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <header className="mb-20">
          <h1 className="serif text-6xl font-bold text-forest tracking-tight mb-6">Master Curators</h1>
          <p className="text-sage max-w-xl text-lg leading-relaxed font-medium">Connect with verified botanical architects and landscaping specialists to redefine your living environment.</p>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 text-sage gap-6">
            <Loader2 className="animate-spin" size={48} />
            <p className="font-bold uppercase tracking-widest text-xs">Summoning Professionals...</p>
          </div>
        ) : experts.length > 0 ? (
          <div className="grid grid-cols-1 gap-12">
            {experts.map((expert, idx) => (
              <motion.div
                key={expert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                className="bg-white rounded-[60px] p-8 lg:p-12 border border-stone/30 flex flex-col lg:flex-row gap-12 group hover:shadow-2xl hover:shadow-forest/10 transition-all duration-700 overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-moss/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                
                <div className="w-full lg:w-96 aspect-square lg:aspect-auto rounded-[48px] rounded-br-none overflow-hidden shrink-0 relative card-shadow bg-stone/10">
                  <img 
                    src={expert.image || expert.imageURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.id}`} 
                    alt={expert.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  />
                </div>

                <div className="flex-grow flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-10">
                    <div>
                      <h3 className="serif text-4xl font-bold text-forest mb-2">{expert.name}</h3>
                      <p className="text-[10px] font-bold text-moss uppercase tracking-[0.4em]">{expert.role}</p>
                    </div>
                    <div className="flex items-center gap-8 bg-stone/10 px-8 py-4 rounded-[24px]">
                      <div className="text-center">
                        <div className="flex items-center gap-1.5 text-sm font-bold text-forest">
                          <Star size={14} className="text-moss fill-moss" />
                          {expert.rating || "5.0"}
                        </div>
                        <p className="text-[9px] text-sage uppercase tracking-widest font-bold mt-1">Rating</p>
                      </div>
                      <div className="w-px h-10 bg-stone/40" />
                      <div className="text-center">
                        <div className="text-sm font-bold text-forest">{expert.reviews || 0}</div>
                        <p className="text-[9px] text-sage uppercase tracking-widest font-bold mt-1">Reviews</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sage text-lg leading-relaxed mb-10 italic serif font-medium border-l-4 border-moss pl-6">
                    "{expert.bio}"
                  </p>

                  <div className="flex flex-wrap gap-3 mb-12">
                    {(expert.specialties || []).map((s: string) => (
                      <span key={s} className="text-[10px] font-bold bg-forest text-white px-5 py-2.5 rounded-full uppercase tracking-widest border border-forest hover:bg-white hover:text-forest transition-colors cursor-default">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-8 pt-10 border-t border-stone/30">
                    <div className="flex items-center gap-3 text-sage">
                      <MapPin size={20} className="text-moss" />
                      <span className="text-sm font-bold uppercase tracking-widest">{expert.location}</span>
                    </div>
                    <div className="flex items-center gap-5 w-full sm:w-auto">
                      <div className="text-3xl font-bold text-forest mr-6">${expert.hourlyRate || expert.rate}/hr</div>
                      <button className="w-14 h-14 flex items-center justify-center text-forest border border-stone/50 rounded-full hover:bg-forest hover:text-white transition-all duration-500">
                        <MessageSquare size={20} />
                      </button>
                      <button className="flex-grow sm:flex-grow-0 bg-forest text-white h-14 px-10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-moss hover:text-forest transition-all shadow-xl shadow-forest/10">
                         Hire Professional
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 text-sage gap-6">
             <Sparkles size={48} className="opacity-20" />
             <p className="font-bold uppercase tracking-widest text-xs">The board is currently vacant.</p>
          </div>
        )}
      </div>
    </div>
  );
}
