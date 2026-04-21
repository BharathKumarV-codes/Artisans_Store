// Cart.jsx - Stunning Dark Professional Basket
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Minus, Plus, Trash2, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = async () => {
    if (!user) return;
    setIsCheckingOut(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        totalAmount: totalPrice + (totalPrice > 75 ? 0 : 15),
      };

      await api.post('/orders', orderData);
      setIsSuccess(true);
      clearCart();
    } catch (err) {
      console.error('Checkout failed:', err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="glass-card p-12 max-w-lg border-white/10"
        >
           <motion.div
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
             className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-500"
           >
             <Sparkles size={40} />
           </motion.div>

           <h2 className="text-5xl font-display font-black text-white mb-6">Discovery Secured.</h2>
           <p className="text-slate-500 font-body mb-10 text-lg leading-relaxed">Thank you for supporting our artisans. Your handcrafted treasures have been logged and are being prepared for dispatch.</p>
           <Link to="/products" className="btn-primary w-full py-5">
             Continue Collecting
           </Link>
        </motion.div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center pt-24 pb-24 text-center">
        <div className="section">
          <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-10 text-slate-700">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-5xl font-display font-black text-white mb-4">Your basket is empty.</h2>
          <p className="text-slate-500 font-body mb-12 max-w-sm mx-auto">The store is filled with unique masterpieces waiting to be discovered.</p>
          <Link to="/products" className="btn-primary">Return to Masterpieces</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      <div className="section pt-10">
        <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-10 text-gradient uppercase">Your Collection<span className="text-white/20 italic serif font-normal">.</span></h1>



        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* CART ITEMS LIST */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="popLayout">
              {cartItems.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-card p-6 flex flex-col sm:flex-row gap-8 items-center border-white/5 group hover:border-white/10"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-700"
                  />

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-2xl font-display font-black text-white mb-1 group-hover:text-white transition-colors">{item.name}</h3>

                    <p className="text-[10px] font-accent uppercase tracking-[0.4em] text-slate-600 font-black mb-6">{item.category}</p>

                    <div className="flex items-center justify-center sm:justify-start gap-6">
                      {/* Qty Selector */}
                      <div className="flex items-center bg-white/5 rounded-full px-2 border border-white/10">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-accent font-black text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-slate-700 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-display font-black text-white">${item.price * item.quantity}</p>
                    <p className="text-[10px] font-accent text-slate-600 tracking-widest uppercase mt-1">${item.price} EA</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
               onClick={clearCart}
               className="text-[10px] font-accent font-black text-slate-700 uppercase tracking-[0.4em] hover:text-red-500 transition-colors flex items-center gap-2 mx-auto sm:mx-0 pt-6"
            >
              <Trash2 size={14} /> Dissolve Basket
            </button>
          </div>

          {/* SUMMARY SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="glass-card p-10 border-white/10 sticky top-32">

              <h2 className="text-3xl font-display font-black text-white mb-10 pb-6 border-b border-white/5 leading-none tracking-tight uppercase">Summary</h2>

              <div className="space-y-6 mb-10">
                <div className="flex justify-between font-accent text-[9px] text-slate-600 uppercase tracking-[0.4em] font-black">
                  <span>Subtotal</span>
                  <span className="text-white">${totalPrice}</span>
                </div>
                <div className="flex justify-between font-accent text-[9px] text-slate-600 uppercase tracking-[0.4em] font-black">
                  <span>Logistics</span>
                  <span className={totalPrice > 75 ? 'text-white/60 italic' : 'text-white'}>{totalPrice > 75 ? 'INCLUDED' : '$15'}</span>

                </div>
              </div>

              <div className="flex justify-between items-end mb-12 pt-8 border-t border-white/5">
                <div>
                    <p className="text-[9px] font-accent font-black text-slate-700 uppercase tracking-[0.4em] mb-2">Total Amount</p>
                    <p className="text-5xl font-display font-black text-white leading-none tracking-tight">${totalPrice + (totalPrice > 75 ? 0 : 15)}</p>
                </div>
              </div>

              <button
                 onClick={handleCheckout}
                 disabled={isCheckingOut}
                 className="w-full bg-white text-black font-accent font-black py-5 rounded-2xl flex items-center justify-center gap-4 hover:bg-white/90 transition-all shadow-xl group disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-xs"
              >
                {isCheckingOut ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Connecting...
                  </div>
                ) : (
                  <>Secure Dispatch <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>

              <div className="mt-10 flex items-center justify-center gap-3 opacity-20">
                 <ShieldCheck size={20} />
                 <span className="text-[9px] font-accent font-black uppercase tracking-[0.3em]">Encrypted Channel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
