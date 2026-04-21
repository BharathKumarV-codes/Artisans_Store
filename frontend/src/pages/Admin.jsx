// Admin.jsx - Stunning Dark Professional Management Dashboard
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Edit2, Trash2, X, CheckCircle, AlertCircle, Loader,
  ShoppingBag, Package, LayoutGrid, TrendingUp, ArrowRight, ShieldCheck
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered'];
const CATEGORIES = ['Wood', 'Clay', 'Painting', 'Textile', 'Bamboo', 'Ceramic', 'Macrame', 'Driftwood'];

const EMPTY_FORM = {
  name: '', description: '', price: '', category: 'Wood',
  image: '', stock: 10, featured: false, artisan: '',
};

const Admin = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('products'); 

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formLoading, setFormLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/admin-login');
  }, [user, navigate]);

  useEffect(() => {
    if (user?.role === 'admin') fetchProducts();
  }, [user]);

  useEffect(() => {
    if (tab === 'orders' && user?.role === 'admin') fetchOrders();
  }, [tab, user]);

  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (err) {
      console.error('Fetch failed', err);
    } finally {
      setProductsLoading(false);
    }
  };

  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (err) {
      console.error('Fetch failed', err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleOpenModal = (prod = null) => {
    if (prod) {
      setEditingProduct(prod);
      setFormData({
        name: prod.name, description: prod.description,
        price: prod.price, category: prod.category,
        image: prod.image, stock: prod.stock,
        featured: prod.featured, artisan: prod.artisan || '',
      });
    } else {
      setEditingProduct(null);
      setFormData(EMPTY_FORM);
    }
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Dissolve this artifact from archives?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
      showStatus('success', 'Artifact Dissolved');
    } catch {
      showStatus('error', 'Dissolution Failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (editingProduct) {
        const { data } = await api.put(`/products/${editingProduct._id}`, formData);
        setProducts(prev => prev.map(p => p._id === data._id ? data : p));
        showStatus('success', 'Artifact Updated');
      } else {
        const { data } = await api.post('/products', formData);
        setProducts(prev => [data, ...prev]);
        showStatus('success', 'Artifact Archived');
      }
      setModalOpen(false);
    } catch (err) {
      showStatus('error', 'Operation Failed');
    } finally {
      setFormLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { data } = await api.put(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(prev => prev.map(o => o._id === data._id ? data : o));
      showStatus('success', `Status: ${newStatus}`);
    } catch {
      showStatus('error', 'Status Update Failed');
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Delete this dispatch record?')) return;
    try {
      await api.delete(`/orders/${id}`);
      setOrders(prev => prev.filter(o => o._id !== id));
      showStatus('success', 'Record Purged');
    } catch {
      showStatus('error', 'Purge Failed');
    }
  };

  const showStatus = (type, msg) => {
    setStatus({ type, msg });
    setTimeout(() => setStatus({ type: '', msg: '' }), 3000);
  };

  const totalRevenue = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      <div className="section pt-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-gradient uppercase">Command Centre<span className="text-white/20">.</span></h1>
            <div className="flex items-center gap-3 mt-4 text-slate-500 font-accent font-black uppercase tracking-[0.4em] text-[10px]">
               <ShieldCheck size={14} className="text-white/40" /> Verified Administrator: {user?.name}
            </div>

          </div>
          <button
            onClick={() => { logout(); navigate('/admin-login'); }}
            className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 hover:text-white border-b-2 border-slate-900 hover:border-white transition-all pb-2"
          >
            Terminal Shutdown
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { label: 'Artifacts',     value: products.length, icon: Package,     col: 'text-white' },
            { label: 'Dispatches',    value: orders.length,   icon: ShoppingBag, col: 'text-white' },

            { label: 'Completed',     value: orders.filter(o=>o.status==='Delivered').length, icon: CheckCircle, col: 'text-green-500' },
            { label: 'Yield ($)',     value: totalRevenue.toFixed(0), icon: TrendingUp, col: 'text-white' },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-10 border-white/5 group hover:border-white/10 transition-all">
               <div className="flex justify-between items-start mb-6">
                  <stat.icon size={24} className="text-slate-700 group-hover:text-white transition-colors" />
                  <span className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-slate-700 italic">Live Metric</span>
               </div>
               <p className={`text-5xl font-display font-black tracking-tighter mb-1 ${stat.col}`}>{stat.value}</p>
               <p className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs Control */}
        <div className="flex flex-wrap items-center gap-6 mb-12 border-b border-white/5 pb-8">
          <button onClick={() => setTab('products')} className={`text-[10px] font-accent font-black uppercase tracking-[0.4em] transition-all ${tab === 'products' ? 'text-white border-b-2 border-white pb-2' : 'text-slate-700'}`}>Inventory</button>
          <button onClick={() => setTab('orders')} className={`text-[10px] font-accent font-black uppercase tracking-[0.4em] transition-all ${tab === 'orders' ? 'text-white border-b-2 border-white pb-2' : 'text-slate-700'}`}>Dispatch Logs</button>
          
          {tab === 'products' && (
            <button onClick={() => handleOpenModal()} className="bg-white text-black px-8 py-3 rounded-full ml-auto text-[10px] font-accent font-black uppercase tracking-[0.3em] hover:bg-slate-200 transition-all shadow-xl">
               Add Artifact
            </button>

          )}
        </div>

        {/* Status Toast */}
        <AnimatePresence>
          {status.msg && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className={`fixed top-10 right-10 z-[100] p-6 rounded-2xl glass-card border-white/10 flex items-center gap-4 font-accent font-black text-[10px] uppercase tracking-[0.3em] ${status.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
               {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
               {status.msg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== CONTENT ==================== */}
        {tab === 'products' ? (
          <div className="glass-card overflow-hidden border-white/5">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/5 border-b border-white/5">
                    <tr className="text-[9px] font-accent font-black uppercase tracking-[0.3em] text-slate-600">
                      <th className="px-10 py-6">Artifact</th>
                      <th className="px-10 py-6">Origin</th>
                      <th className="px-10 py-6">Value</th>
                      <th className="px-10 py-6 text-right">Ops</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {products.map(prod => (
                      <tr key={prod._id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-10 py-8">
                          <div className="flex items-center gap-6">
                            <img src={prod.image} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                            <div>
                               <p className="font-display font-black text-white text-lg">{prod.name}</p>
                               <p className="text-[10px] font-accent text-slate-600 uppercase tracking-widest font-black">by {prod.artisan || 'Anonymous'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-10 py-8 text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-500">{prod.category}</td>
                        <td className="px-10 py-8 font-display font-black text-white text-xl">${prod.price}</td>
                        <td className="px-10 py-8 text-right">
                           <div className="flex justify-end gap-6 text-slate-700">
                              <button onClick={() => handleOpenModal(prod)} className="hover:text-white transition-colors"><Edit2 size={16} /></button>
                              <button onClick={() => handleDelete(prod._id)} className="hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        ) : (
          <div className="glass-card overflow-hidden border-white/5">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-white/5 border-b border-white/5">
                    <tr className="text-[9px] font-accent font-black uppercase tracking-[0.3em] text-slate-600">
                      <th className="px-10 py-6">Manifest ID</th>
                      <th className="px-10 py-6">Recipient</th>
                      <th className="px-10 py-6">Asset Value</th>
                      <th className="px-10 py-6">Status</th>
                      <th className="px-10 py-6 text-right">Purge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {orders.map(order => (
                      <tr key={order._id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-10 py-8"><span className="text-[10px] font-mono text-slate-600">#{order._id.slice(-8).toUpperCase()}</span></td>
                        <td className="px-10 py-8">
                           <p className="font-display font-black text-white text-md uppercase">{order.user?.name || 'Guest'}</p>
                           <p className="text-[9px] font-accent text-slate-700 uppercase tracking-widest">{order.user?.email}</p>
                        </td>
                        <td className="px-10 py-8 font-display font-black text-white text-xl">${order.totalAmount}</td>
                        <td className="px-10 py-8">
                           <select value={order.status} onChange={e => handleStatusChange(order._id, e.target.value)} className="bg-white/5 border border-white/10 rounded-lg text-[9px] font-accent font-black uppercase tracking-[0.3em] px-4 py-2 outline-none appearance-none cursor-pointer hover:bg-white hover:text-black transition-all">
                              {STATUS_OPTIONS.map(s => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
                           </select>
                        </td>
                        <td className="px-10 py-8 text-right">
                           <button onClick={() => handleDeleteOrder(order._id)} className="text-slate-800 hover:text-red-500 transition-all"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        )}
      </div>

      {/* ==================== PRODUCT MODAL ==================== */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)} className="absolute inset-0 bg-black/95 backdrop-blur-2xl" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} className="glass-card w-full max-w-2xl border-white/10 relative z-10 overflow-hidden" >
              <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter">{editingProduct ? 'Modifying Asset' : 'Archiving New Asset'}</h2>
                <button onClick={() => setModalOpen(false)} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition"><X size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[60vh] overflow-y-auto bg-[#080808]">
                <div className="md:col-span-2">
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">Masterpiece Name</label>
                   <input type="text" className="input-field !bg-white/5 !border-white/5 focus:!border-white/20" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">Origin Category</label>
                   <select className="input-field !bg-white/5 !border-white/5" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                      {CATEGORIES.map(c => <option key={c} value={c} className="bg-black text-white">{c}</option>)}
                   </select>
                </div>
                <div>
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">Valuation ($)</label>
                   <input type="number" className="input-field !bg-white/5 !border-white/5" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                </div>
                <div className="md:col-span-2">
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">High-Fidelity Image URL</label>
                   <input type="url" className="input-field !bg-white/5 !border-white/5" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} required />
                </div>
                <div className="md:col-span-2">
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">Master Artisan Name</label>
                   <input type="text" className="input-field !bg-white/5 !border-white/5" placeholder="Who crafted this?" value={formData.artisan} onChange={e => setFormData({ ...formData, artisan: e.target.value })} required />
                </div>
                <div className="md:col-span-2 flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/5">
                   <input 
                      type="checkbox" 
                      id="isFeatured"
                      checked={formData.featured} 
                      onChange={e => setFormData({ ...formData, featured: e.target.checked })} 
                      className="w-5 h-5 accent-white rounded-lg cursor-pointer"
                   />
                   <label htmlFor="isFeatured" className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-white/60 hover:text-white cursor-pointer select-none transition-colors">
                      Display on Home Gallery
                   </label>
                </div>
                <div className="md:col-span-2">
                   <label className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 block mb-3">Artifact Description</label>
                   <textarea className="input-field h-32 resize-none !bg-white/5 !border-white/5" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                </div>

                <button type="submit" disabled={formLoading} className="md:col-span-2 btn-primary py-5">
                   {formLoading ? 'Executing Request...' : 'Authorize Records'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
