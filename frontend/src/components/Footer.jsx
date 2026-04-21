// Footer.jsx - Stunning Dark Professional Footer
import { Link } from 'react-router-dom';
import { Mail, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-24 border-t border-white/5 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="section grid grid-cols-1 lg:grid-cols-4 gap-20 relative z-10">
        {/* Brand Information */}
        <div className="lg:col-span-2 space-y-8">
          <Link to="/" className="text-3xl font-display font-black tracking-tighter hover:tracking-normal transition-all duration-700">
            ARTISANS<span className="text-white/20">.</span>
          </Link>
          <p className="max-w-md text-slate-500 font-body text-lg leading-relaxed">
            Curating the finest handcrafted treasures from master artisans. 
            A high-fidelity digital archive where ancient techniques meet modern architectural design.
          </p>
          <div className="flex gap-6 items-center pt-4">
             {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
                   <Icon size={18} />
                </a>
             ))}
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.4em] text-slate-500 mb-8">Navigation</h4>
          <ul className="space-y-4">
            {['Products', 'Artifacts', 'Philosophy', 'Archives'].map(item => (
              <li key={item}>
                <Link to="/products" className="text-slate-400 hover:text-white transition-colors text-sm font-accent tracking-widest uppercase">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.4em] text-slate-500 mb-8">Newsletter</h4>
          <p className="text-slate-600 text-sm mb-6 font-body">Subscribe to receive exclusive access to the 2026 Collection.</p>
          <div className="relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-700 group-hover:text-white transition-colors" size={16} />
            <input 
              type="email" 
              placeholder="Join the archive"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-xs font-accent tracking-widest outline-none focus:ring-2 focus:ring-white/20 transition-all opacity-60 focus:opacity-100"
            />
          </div>
        </div>
      </div>

      {/* Under Footer */}
      <div className="section mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex items-center gap-3 text-slate-800">
           <ShieldCheck size={16} />
           <span className="text-[9px] font-accent font-black uppercase tracking-[0.4em]">Protected Architecture</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-10 text-[9px] font-accent font-black uppercase tracking-[0.3em] text-slate-700">
          <p>© 2026 Artisans Store Masterworks. Independent Collective.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Shipping</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
