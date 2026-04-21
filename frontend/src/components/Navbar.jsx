// Navbar.jsx - Sticky navigation bar with logo, links, user menu, and cart icon

import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Menu, X, LogOut, Settings, Package } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Add shadow when user scrolls down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/products' },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl shadow-2xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      {/* Top bar – tagline strip */}
      <div className="bg-black text-white/40 text-[9px] font-accent font-black text-center py-2 tracking-[0.4em] border-b border-white/5 uppercase">
        FREE SHIPPING ON ORDERS OVER $75 • HANDCRAFTED WITH LOVE
      </div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-display font-black text-white tracking-tighter hover:tracking-normal transition-all duration-700">
              ARTIFACTS<span className="text-white/20">.</span>
            </span>
          </Link>


          {/* DESKTOP NAV LINKS */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-accent font-black text-[10px] uppercase tracking-[0.45em] transition-all duration-300 hover:text-white ${
                  location.pathname === link.to
                    ? 'text-white border-b border-white pb-1 px-1'
                    : 'text-slate-500'
                }`}

              >
                {link.label}
              </Link>
            ))}

            {/* Admin link – only visible for admin users */}
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="font-accent font-black text-[10px] uppercase tracking-[0.45em] text-white/50 hover:text-white transition-all border border-white/10 px-5 py-2 rounded-full"
              >
                Admin
              </Link>

            )}
          </div>

          {/* RIGHT SIDE: Cart + User */}
          <div className="flex items-center gap-3">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-white/50 hover:text-white transition-colors"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems || 'empty'}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-white text-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-accent font-black tracking-normal"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>


            {/* User section */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-5 py-2 rounded-full font-accent text-[9px] font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all"
                >
                  <User size={13} />
                  <span className="hidden sm:inline">{String(user?.name || 'User').split(' ')[0]}</span>
                </button>


                {/* User dropdown */}
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                    >
                      <div className="px-5 py-4 border-b border-white/5 bg-white/5">
                        <p className="text-[8px] text-slate-600 font-accent font-black uppercase tracking-[0.4em] mb-1">Authenticated</p>
                        <p className="text-[10px] font-accent font-black text-white/80 truncate leading-none uppercase tracking-widest">{user.email}</p>
                      </div>

                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-400 hover:bg-white/5 transition-colors font-accent"
                        >
                          <Package size={14} /> My Orders
                        </Link>
                        {user.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-400 hover:bg-white/5 transition-colors font-accent"
                          >
                            <Settings size={14} /> Admin Panel
                          </Link>
                        )}

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 transition-colors font-accent"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/auth" className="bg-white text-black font-accent font-black text-[9px] uppercase tracking-[0.3em] px-8 py-3 rounded-full hover:bg-slate-200 transition-all duration-300 shadow-xl">
                Sign In
              </Link>
            )}


            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-white/50"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-black border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-accent font-black uppercase tracking-[0.2em] text-[10px] text-slate-500 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {user?.role === 'admin' && (
                <Link to="/admin" className="font-accent font-black uppercase tracking-[0.2em] text-[10px] text-white/40">
                  Admin
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.nav>
  );
};

export default Navbar;
