// ProductCard.jsx - Stunning Dark Glassmorphism Design
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full flex flex-col bg-white/5 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-white/20"
    >
      {/* = Image Area = */}
      <div className="relative aspect-[1/1] overflow-hidden m-2 rounded-[2rem]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
          <Link
            to={`/product/${product._id}`}
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hover:bg-slate-200 transition-all duration-300 scale-90 group-hover:scale-100 shadow-xl"
          >
            <Eye size={22} />
          </Link>

          <button
            onClick={() => addToCart(product)}
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hover:bg-slate-200 transition-all duration-300 scale-90 group-hover:scale-100 shadow-xl delay-75"
          >
            <ShoppingBag size={20} />
          </button>

        </div>

        {/* Top Badge */}
        {product.isFeatured && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-black text-[9px] font-accent font-black uppercase tracking-[0.4em] px-4 py-1.5 rounded-full shadow-lg">
            Certified Artifact
          </div>

        )}
      </div>

      {/* = Content Area = */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4 uppercase">
          <h3 className="text-xl font-display font-black text-white group-hover:text-slate-300 transition-all leading-tight">
            {product.name}
          </h3>
        </div>

        
        <p className="text-slate-500 font-body text-xs line-clamp-2 mb-8 leading-relaxed opacity-60 group-hover:opacity-100 transition-all">
          {product.category} — {product.description.slice(0, 80)}...
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="text-2xl font-display font-black text-white flex items-baseline gap-1">
             <span className="text-xs text-slate-500 font-accent tracking-widest uppercase">$</span>
             {product.price}
          </div>
          <button 
             onClick={() => addToCart(product)}
             className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all underline underline-offset-8"
          >
             Secure Artifact
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
