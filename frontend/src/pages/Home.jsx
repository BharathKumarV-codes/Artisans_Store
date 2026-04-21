// Home.jsx - Stunning, Igloo-inspired Dark Professional Theme
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import api from '../api/axios';
import MarqueeStrip from '../components/MarqueeStrip';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products/featured');
        setFeatured(data);
      } catch (err) {
        console.error('Failed to fetch featured products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // Professional reveal variants
  const revealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-16 pb-8 px-6">
        <div className="max-w-[1400px] mx-auto text-center relative z-10 mt-4">



          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-white/60" />
            <span className="text-[10px] font-accent font-black uppercase tracking-[0.5em] text-white/70">
              The 2026 Collection
            </span>
          </motion.div>


          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10vw] md:text-[8vw] font-display font-black leading-[0.85] tracking-tighter mb-12 text-gradient"
          >
            THE MASTERPIECE <br />
            COLLECTION<span className="text-white italic serif font-normal">.</span>
          </motion.h1>



          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="text-lg md:text-xl text-slate-400 font-body max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            A high-fidelity digital showroom of independent artisans. Where ancient techniques meet modern architectural design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Link to="/products" className="btn-primary group">
              Explore Artifacts <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/auth" className="btn-outline">
              Our Vision
            </Link>
          </motion.div>
        </div>
      </section>

      {/* = Marquee of Trust = */}
      <div className="border-y border-white/5 py-1">
        <MarqueeStrip />
      </div>

      {/* ==================== FEATURED COLLECTION ==================== */}
      <section className="py-12 bg-black relative">


        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-8"
          >


            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-display font-black leading-tight tracking-tighter mb-6">
                ARCHITECTURAL <br /> ESSENTIALS
              </h2>
              <p className="text-slate-500 font-body text-lg border-l-2 border-white/20 pl-6">
                Curated selection of our most requested handmade artifacts. Each piece is authenticated and numbered.
              </p>
            </div>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(i => <div key={i} className="aspect-[3/4] bg-white/5 rounded-[3rem] animate-pulse" />)}
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
            >
              {featured.map(product => (
                <motion.div key={product._id} variants={revealVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-28"
          >
            <Link to="/products" className="group inline-flex items-center gap-3 text-[10px] font-accent font-black uppercase tracking-[0.4em] text-white/50 hover:text-white transition-all">
              Visit the Store <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* ==================== CRAFT PHILOSOPHY ==================== */}
      <section className="py-12 relative">


        <div className="section grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-10 leading-none">
              BUILT FOR <br /> A LIFETIME.
            </h2>
            <div className="space-y-12">
              {[
                { icon: Heart, title: 'Ethical Sourcing', desc: 'Every material is traced back to its origin, ensuring fair wages and environmental respect.' },
                { icon: ShieldCheck, title: 'Authenticity', desc: 'Digital certificate of authenticity provided with every piece.' },
                { icon: Leaf, title: 'Sustainability', desc: 'Zero plastic packaging. Forever repairs available for all items.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/5 group shadow-2xl"
          >
            <img
              src="https://imgs.search.brave.com/K4L5GJLD9N4FKJRXHSu5DhiOpdPqlXXpa0xA2B4UziE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTEy/ODkwNDQyL3Bob3Rv/L3lvdXItc21pbGUt/aXMteW91ci1sb2dv/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz04U1B6cTBlYTV6/bWNEemRjQnRORTht/YUJnMXJHY1JjTGtO/UGZaNkRpdDBVPQ"
              alt="High-end ceramic artistry"
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
            <div className="absolute top-10 right-10 flex flex-col gap-2">
              <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 text-[10px] font-accent font-black uppercase tracking-[0.4em]">Hands To Hands</div>
              <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 text-[10px] font-accent font-black uppercase tracking-[0.4em]">Professionals</div>
            </div>
          </motion.div>




        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 border-t border-white/5 text-center">


        <div className="section">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            className="text-6xl md:text-[10vw] font-display font-black tracking-tighter mb-16 text-white"
          >
            JOIN THE STORE.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/auth" className="btn-primary">Become a Member</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
