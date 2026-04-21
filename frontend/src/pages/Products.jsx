// Products.jsx - Stunning Dark Professional Shop Page
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronDown } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Wood', 'Clay', 'Painting', 'Textile', 'Bamboo', 'Ceramic', 'Macrame', 'Driftwood'];
const SORT_OPTIONS = [
  { label: 'Newest Arrivals', value: 'new' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('new');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `/products?category=${category}&search=${search}`;
        const { data } = await api.get(url);

        let sortedData = [...data];
        if (sort === 'price_asc') sortedData.sort((a, b) => a.price - b.price);
        else if (sort === 'price_desc') sortedData.sort((a, b) => b.price - a.price);
        else sortedData.reverse();

        setProducts(sortedData);
      } catch (err) {
        console.error('Failed to fetch products', err);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchProducts, search ? 500 : 0);
    return () => clearTimeout(timeout);
  }, [category, search, sort]);

  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      {/* = Header Section = */}
      <div className="pt-20 pb-16 border-b border-white/5">
        <div className="section text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-[8vw] font-display font-black tracking-tighter mb-8 text-gradient uppercase"
          >
            THE COLLECTION<span className="text-white/20">.</span>
          </motion.h1>

          <p className="text-slate-500 font-body max-w-xl mx-auto italic">Explore our curated gallery of handcrafted masterworks. Every piece is a unique fusion of tradition and visionary art.</p>
        </div>
      </div>

      {/* = FILTER & SEARCH BAR = */}
      <div className="sticky top-16 z-30 bg-black/80 backdrop-blur-2xl border-b border-white/5">
        <div className="section py-6 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search by material..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field input-icon-left !bg-white/5 !border-white/10"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto no-scrollbar py-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-shrink-0 px-6 py-2.5 rounded-full font-accent text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 border ${
                  category === cat
                    ? 'bg-white text-black border-white shadow-xl'
                    : 'bg-transparent text-slate-500 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* = PRODUCTS GRID = */}
      <div className="section mt-16">
        <div className="flex justify-between items-center mb-12">
          <p className="text-[10px] font-accent text-slate-500 uppercase tracking-[0.4em]">
            Digital Assets: <span className="text-white font-black">{products.length} Items</span>
          </p>
          <div className="flex items-center gap-4 group cursor-pointer">
             <SlidersHorizontal size={14} className="text-slate-600 group-hover:text-white transition-colors" />
             <select
               value={sort}
               onChange={(e) => setSort(e.target.value)}
               className="bg-transparent font-accent text-[10px] font-black text-white uppercase tracking-[0.4em] outline-none cursor-pointer"
             >
               {SORT_OPTIONS.map(opt => (
                 <option key={opt.value} value={opt.value} className="bg-black text-white">{opt.label}</option>
               ))}
             </select>
          </div>

        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="aspect-[3/4] bg-white/5 rounded-[3rem] animate-pulse" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            <AnimatePresence mode="popLayout">
              {products.map(product => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-40">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5">
               <Search size={32} className="text-slate-700" />
            </div>
            <h3 className="text-3xl font-display font-black text-white mb-2">Inventory Exhausted</h3>
            <p className="text-slate-500 font-body">No masterpieces match your current filter parameters.</p>
            <button
              onClick={() => {setCategory('All'); setSearch('');}}
              className="mt-10 btn-outline"
            >
              Reset Search Parameters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
