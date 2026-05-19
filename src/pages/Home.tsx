import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Leaf, Sprout, Star, ShieldCheck, Users, Database } from "lucide-react";
import { Link } from "react-router-dom";
import { seedDatabase } from "../lib/seed";
import { toast } from "sonner";

export default function Home() {
  useEffect(() => {
    // Automatically attempt to seed if needed on mount
    seedDatabase().catch(console.error);
  }, []);

  const features = [
    { icon: <Leaf />, title: "Premium Nursery", description: "Sourced from the best organic farms with 100% health guarantee." },
    { icon: <Users />, title: "Expert Services", description: "Verified garden experts for landscaping and maintenance." },
    { icon: <Sprout />, title: "AI Plant Care", description: "Smart disease detection and personalized care schedules." },
    { icon: <ShieldCheck />, title: "Secure Payments", description: "Milestone-based payments for your peace of mind." },
  ];

  return (
    <div className="bg-cream min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-52">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="text-center lg:text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="serif text-6xl lg:text-8xl font-bold text-forest tracking-tight leading-[1]">
                Curated <br />
                <span className="italic text-sage font-medium">Living</span> Art.
              </h1>
              <p className="mt-8 text-xl text-sage max-w-md leading-relaxed">
                From rare tropical monsters to minimalist succulents. Transform your living space into a private sanctuary.
              </p>
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/catalog"
                  className="bg-forest text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-forest/90 transition-all shadow-xl shadow-forest/10"
                >
                  Shop Plants
                </Link>
                <Link
                  to="/marketplace"
                  className="bg-stone/20 text-forest px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone/30 transition-all border border-stone/50"
                >
                  Expert Help
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Image/Background */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-1/2 h-[85%] pointer-events-none pr-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-full bg-[#F2F4F2] rounded-[120px] rounded-bl-none overflow-hidden card-shadow"
          >
             <img 
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2664&auto=format&fit=crop" 
              alt="Lush Greenhouse"
              className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-stone/50 py-20 relative before:absolute before:inset-0 before:bg-stone/5 before:pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center lg:text-left">
            <div>
              <p className="text-4xl font-bold text-forest">12,400+</p>
              <p className="text-[10px] text-sage mt-2 uppercase tracking-[0.3em] font-bold">Plants Shipped</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-forest">850+</p>
              <p className="text-[10px] text-sage mt-2 uppercase tracking-[0.3em] font-bold">Certified Experts</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-forest">50k+</p>
              <p className="text-[10px] text-sage mt-2 uppercase tracking-[0.3em] font-bold">Community Members</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-forest">4.92</p>
              <p className="text-[10px] text-sage mt-2 uppercase tracking-[0.3em] font-bold">Avg Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-xl">
              <h2 className="serif text-5xl font-bold text-forest leading-tight">Elevating botanical <br /><span className="italic text-sage font-medium">standards.</span></h2>
            </div>
            <p className="text-sage max-w-sm mb-2 font-medium">We combine editorial design with horticultural expertise to transform your environment.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[40px] bg-white border border-stone/50 hover:bg-forest hover:text-white transition-all duration-500 group shadow-sm hover:shadow-2xl hover:shadow-forest/20"
              >
                <div className="bg-stone/20 w-12 h-12 flex items-center justify-center rounded-2xl text-forest mb-8 group-hover:bg-moss group-hover:scale-110 transition-all">
                  {f.icon}
                </div>
                <h3 className="serif text-xl font-bold mb-4">{f.title}</h3>
                <p className="text-sage text-sm leading-relaxed group-hover:text-stone/80 transition-colors">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pb-32 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-forest rounded-[60px] px-8 py-20 lg:py-32 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(163,177,138,0.15),transparent_50%)]"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="serif text-5xl lg:text-7xl font-bold mb-10 leading-tight">Start your green <br /> <span className="italic font-medium text-moss">transformation.</span></h2>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/catalog" className="bg-moss text-forest h-16 flex items-center px-12 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-xl shadow-moss/10">
                  Shop Catalog
                </Link>
                <Link to="/marketplace" className="glass h-16 flex items-center px-12 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/20 transition-all border border-white/20">
                  Join Marketplace
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
