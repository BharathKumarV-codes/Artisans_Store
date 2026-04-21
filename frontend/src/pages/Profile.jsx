// Profile.jsx - Stunning Dark Professional Account View
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Clock, CheckCircle, Truck, RefreshCw, ChevronRight, X, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const STATUS_ICONS = {
  'Pending':   <Clock size={18} className="text-white/40" />,
  'Processing': <RefreshCw size={18} className="text-white/60 animate-spin" />,
  'Shipped':    <Truck size={18} className="text-white" />,
  'Delivered':  <CheckCircle size={18} className="text-white" />
};


const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, []);

  return (
    <div className="bg-black min-h-screen pb-24 text-white p-6">
      <div className="section pt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-8">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display font-black tracking-tighter text-gradient uppercase"
            >
              {user?.name} Account<span className="text-white/20">.</span>
            </motion.h1>


            <p className="text-slate-500 font-body text-lg italic mt-4">Welcome back to the collection, {user?.name}.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Account Info Side Card */}
          <div className="lg:col-span-1">
            <div className="glass-card p-10 border-white/5 sticky top-32">
              <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-white text-4xl font-display font-black mb-8 shadow-2xl">
                {user?.name?.[0]}
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 mb-2">Authenticated Name</p>
                  <p className="text-xl font-display font-black text-white">{user?.name}</p>
                </div>
                <div>
                  <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 mb-2">Secure Email</p>
                  <p className="text-slate-400 font-body">{user?.email}</p>
                </div>
                <div className="pt-10">
                  <Link to="/products" className="btn-primary w-full py-4 text-[10px] tracking-[0.3em]">Visit the Store</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Orders list */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-display font-black text-white mb-10 flex items-center gap-4 uppercase tracking-tighter leading-none">
              <Package size={28} className="text-slate-500" /> Acquisition History
            </h2>


            {loading ? (
              <div className="space-y-8">
                {[1, 2].map(i => <div key={i} className="h-48 glass-card animate-pulse" />)}
              </div>
            ) : orders.length === 0 ? (
              <div className="glass-card p-20 text-center border-white/5">
                <ShoppingBag size={64} className="mx-auto text-slate-800 mb-8" />
                <p className="text-2xl font-display font-black text-white mb-4 uppercase">Archive Empty</p>
                <p className="text-slate-500 mb-10">You have no recorded acquisitions in the gallery.</p>
                <Link to="/products" className="btn-outline">Explore Masterpieces</Link>
              </div>
            ) : (
              <div className="space-y-8">
                {orders.map((order, idx) => (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedOrder(order)}
                    className="glass-card cursor-pointer overflow-hidden group border-white/5 hover:border-white/10"
                  >
                    <div className="p-8 md:p-10">
                      <div className="flex flex-wrap justify-between items-center gap-6 mb-10">
                        <div className="flex items-center gap-4">
                          <div className="p-4 bg-white/5 rounded-[1.5rem] group-hover:bg-white group-hover:text-black transition-all border border-white/5">
                            {STATUS_ICONS[order.status] || <Clock size={20} />}
                          </div>
                          <div>
                            <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700">ID: {order._id.slice(-8).toUpperCase()}</p>
                            <span className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-white/50">
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700">Value</p>
                          <p className="text-3xl font-display font-black text-white">${order.totalAmount.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-accent font-black text-slate-600 uppercase tracking-[0.4em]">
                         <span>Dated: {new Date(order.createdAt).toLocaleDateString()}</span>
                         <span className="flex items-center gap-2 group-hover:text-white transition-all underline underline-offset-8 decoration-white/0 group-hover:decoration-white/100">
                            View Receipt <ChevronRight size={14} />
                         </span>
                      </div>

                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== RECEIPT MODAL ==================== */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedOrder(null)} className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="glass-card w-full max-w-2xl bg-[#080808] border-white/10 relative z-10 overflow-hidden" >
              <div className="p-10 flex justify-between items-center border-b border-white/5">
                <div>
                  <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-600 mb-2">Formal Receipt</p>
                  <h2 className="text-3xl font-display font-black text-white leading-none">#{selectedOrder._id.slice(-8).toUpperCase()}</h2>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition" >
                  <X size={20} />
                </button>
              </div>

              <div className="p-10 max-h-[60vh] overflow-y-auto space-y-10">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-6">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-[1.5rem] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                      <div>
                        <p className="font-display font-black text-white text-xl">{item.name}</p>
                        <p className="text-[9px] font-accent font-black text-slate-600 uppercase tracking-[0.4em] mt-1">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-display font-black text-white text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="p-10 bg-white/5 space-y-4">
                <div className="flex justify-between text-[10px] font-accent font-black text-slate-600 uppercase tracking-[0.3em]">
                  <span>Total Acquisition Value</span>
                  <span className="text-white text-2xl font-display font-black leading-none">${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="btn-primary w-full py-5 mt-6 border-none" >
                  Exit Archive
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
