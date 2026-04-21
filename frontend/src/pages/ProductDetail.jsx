// ProductDetail.jsx - Stunning Dark Professional Piece View
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    addToCart(product, quantity);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error('Failed to fetch product', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center font-accent text-slate-500 animate-pulse uppercase tracking-[0.5em] text-xs">Authenticating Masterpiece...</div>;
  if (!product) return <div className="min-h-screen bg-black flex items-center justify-center font-display text-2xl text-red-500">Record Not Found.</div>;

  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      {/* Back Button */}
      <div className="section pt-10 pb-6">
        <Link to="/products" className="inline-flex items-center gap-3 text-slate-500 font-accent font-black uppercase tracking-[0.4em] text-[10px] hover:text-white transition-all group">
          <ChevronLeft size={14} className="group-hover:-translate-x-2 transition-transform" /> Return to Collection
        </Link>
      </div>

      <div className="section grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* IMAGE GALLERY */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
           className="relative rounded-[4rem] overflow-hidden shadow-2xl border border-white/5 bg-white/5 p-4 group"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[4/5] object-cover rounded-[3rem] grayscale group-hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        {/* INFO SECTION */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-4 mb-8">
             <span className="bg-white/5 text-white/50 px-5 py-2 rounded-full text-[9px] font-accent font-black uppercase tracking-[0.4em] border border-white/5">
               {product.category} Piece
             </span>
             <span className="text-slate-700 text-[10px] font-accent font-black uppercase tracking-[0.3em]">• {product.stock > 0 ? 'Limited Availability' : 'Cataloged Only'}</span>

          </div>

          <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-6 leading-[0.9] tracking-tighter">
            {product.name}<span className="text-white/20 italic serif font-normal">.</span>
          </h1>


          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-500">
                <Heart size={20} />
            </div>

            <div>
              <p className="text-[9px] font-accent font-black text-slate-600 uppercase tracking-[0.4em]">Master Artisan</p>
              <p className="text-lg font-display font-black text-white">{product.artisan || 'Imperial Collective'}</p>
            </div>
          </div>

          <p className="text-4xl font-display font-black text-white mb-10 tracking-tight">
            <span className="text-xs text-slate-600 font-accent tracking-widest uppercase mr-2">$</span>
            {product.price}
          </p>

          <p className="text-slate-500 font-body leading-relaxed mb-12 text-lg opacity-80 border-l-2 border-white/5 pl-8">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-6 mb-16">
            <div className="flex items-center bg-white/5 rounded-full border border-white/10 p-2">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-black text-white"
                > – </button>
                <input
                  type="number"
                  value={quantity}
                  readOnly
                  className="w-12 text-center font-accent font-black bg-transparent outline-none text-white text-xs"
                />
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-black text-white"
                > + </button>
            </div>
            <button
               onClick={handleAddToCart}
               className="btn-primary flex-1 py-5 flex items-center justify-center gap-4 group"
            >
              <ShoppingBag size={20} />
              <span>{user ? 'Add to Cart' : 'Register to Purchase'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-white/5">
             <div className="flex flex-col gap-4">
                <Truck className="text-slate-500" size={20} />
                <div className="text-[9px] font-accent uppercase tracking-[0.4em] font-black leading-snug text-slate-500">Global Logistics</div>
             </div>
             <div className="flex flex-col gap-4">
                <ShieldCheck className="text-slate-500" size={20} />
                <div className="text-[9px] font-accent uppercase tracking-[0.4em] font-black leading-snug text-slate-500">Security Vault</div>
             </div>
             <div className="flex flex-col gap-4">
                <RefreshCw className="text-slate-500" size={20} />
                <div className="text-[9px] font-accent uppercase tracking-[0.4em] font-black leading-snug text-slate-500">Insured Return</div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
