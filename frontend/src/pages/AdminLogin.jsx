// AdminLogin.jsx - Stunning Dark Professional Admin Login
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [localError, setLocalError] = useState('');
  const { login, loading, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in as admin
  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    console.log(`🚀 Attempting admin login for: ${formData.email}`);
    const result = await login(formData.email, formData.password);

    console.log(`📦 Login result:`, result);
    if (!result.success) {
      setLocalError(result.message || 'Incorrect username or password');
      return;
    }

    // Role check
    if (result.user?.role !== 'admin') {
      console.warn(`🛑 Access denied: user is not an admin.`);
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      setLocalError('Access denied. This portal is for admins only.');
    } else {
      console.log('✅ Admin authorized! Navigating to dashboard...');
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md z-10"
      >
        <div className="glass-card p-10 md:p-12 border-white/10 relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-8">
              <ShieldCheck size={14} className="text-white/40" />
              <span className="text-[10px] font-accent font-black uppercase tracking-[0.5em] text-white/50">
                Authorized Admin Only
              </span>
            </div>
            <h1 className="text-4xl font-display font-black text-white tracking-tighter mb-4">
              Management Portal<span className="text-white/20">.</span>
            </h1>
          </div>


          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-accent font-black uppercase tracking-widest text-slate-500 ml-1">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="email"
                  className="input-field input-icon-left bg-black/40 border-white/5"
                  placeholder="admin@artisans.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-accent font-black uppercase tracking-widest text-slate-500 ml-1">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="password"
                  className="input-field input-icon-left bg-black/40 border-white/5"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            {localError && (
              <p className="text-red-400 text-xs text-center font-accent font-bold">
                {localError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black w-full group py-5 rounded-2xl font-accent font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-slate-200 transition-all shadow-xl shadow-white/5"
            >
              {loading ? 'Verifying...' : 'Launch Dashboard'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

          </form>
        </div>

        {/* Security Trust Badge */}
        <div className="mt-8 flex items-center justify-center gap-2 text-slate-600">
           <CheckCircle size={14} />
           <span className="text-[9px] font-accent font-bold uppercase tracking-widest">Encrypted Management Channel</span>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
