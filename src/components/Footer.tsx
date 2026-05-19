import { Leaf, Instagram, Twitter, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-forest text-stone/60 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white mb-8">
              <div className="w-6 h-6 bg-moss rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-forest rounded-full"></div>
              </div>
              <span className="text-xl font-bold tracking-tight uppercase">GreenNest</span>
            </Link>
            <p className="text-sm leading-relaxed mb-8 serif italic">
              Premium botanical sanctuary and gardening service marketplace. Redefining living spaces through curated nature.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-moss transition-colors"><Instagram size={18} /></a>
              <a href="#" className="hover:text-moss transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-moss transition-colors"><Facebook size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Shop Nursery</h3>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
              <li><Link to="/catalog" className="hover:text-moss transition-colors">Indoor Plants</Link></li>
              <li><Link to="/catalog" className="hover:text-moss transition-colors">Outdoor Plants</Link></li>
              <li><Link to="/catalog" className="hover:text-moss transition-colors">Seeds & Bulbs</Link></li>
              <li><Link to="/catalog" className="hover:text-moss transition-colors">Fertilizers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Services</h3>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
              <li><Link to="/marketplace" className="hover:text-moss transition-colors">Hire a Gardener</Link></li>
              <li><Link to="/marketplace" className="hover:text-moss transition-colors">Landscaping</Link></li>
              <li><Link to="/marketplace" className="hover:text-moss transition-colors">Maintenance</Link></li>
              <li><Link to="/ai-care" className="hover:text-moss transition-colors">AI Diagnostics</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Newsletter</h3>
            <p className="text-sm mb-6 serif italic">Join our botanical society for exclusive care rituals.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-stone/10 border border-stone/20 rounded-full px-6 py-4 text-[10px] font-bold tracking-widest focus:ring-1 focus:ring-moss text-white outline-none"
              />
              <button className="absolute right-2 top-2 bg-moss text-forest p-2 rounded-full hover:bg-white transition-colors">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-white/5 text-[9px] font-bold uppercase tracking-[0.4em] text-center flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© 2026 GreenNest Nursery & Marketplace. Crafted for life.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Ritual</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
