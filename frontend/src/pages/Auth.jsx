// Auth.jsx - Stunning Dark Professional Auth Page
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [localError, setLocalError] = useState('');
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    let result;
    if (isLogin) {
      result = await login(formData.email, formData.password);
    } else {
      result = await register(formData.name, formData.email, formData.password);
    }

    if (result.success) {
      navigate('/');
    } else {
      setLocalError(result.message || 'Authentication failed');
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
        <div className="glass-card p-10 md:p-12 relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />

          
          <div className="text-center mb-10">
            <motion.div 
              key={isLogin ? 'login-head' : 'sign-head'}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6"
            >
              <Sparkles size={12} className="text-white/40" />

              <span className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-white/50">
                {isLogin ? 'Member Access' : 'Create Account'}
              </span>
            </motion.div>
            <h2 className="text-4xl font-display font-black text-white tracking-tighter">
              {isLogin ? 'Welcome Back.' : 'Join the Collective.'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-[10px] font-accent font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                      type="text"
                      className="input-field input-icon-left"
                      placeholder="Customer Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-accent font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="email"
                  className="input-field input-icon-left"
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-accent font-black uppercase tracking-widest text-slate-500 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="password"
                  className="input-field input-icon-left"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            {localError && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-red-400 text-xs text-center font-accent font-bold"
              >
                {localError}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full group py-5"
            >
              {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Create Account')}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-10 flex flex-col items-center gap-6">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already a member? Sign In'}
            </button>
            
            <div className="w-12 h-px bg-white/5" />
            
            <Link 
              to="/admin-login"
              className="text-[9px] font-accent font-black uppercase tracking-[0.4em] text-slate-700 hover:text-white transition-colors"
            >
              Access Terminal
            </Link>

          </div>
        </div>

        {/* Security Trust Badge */}
        <div className="mt-8 flex items-center justify-center gap-2 text-slate-800">
           <CheckCircle size={14} />
           <span className="text-[9px] font-accent font-bold uppercase tracking-widest text-slate-700">Protected Architecture</span>
        </div>
      </motion.div>
    </div>
  );
};


export default Auth;
