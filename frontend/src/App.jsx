// App.jsx - Root container with smooth page transitions
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import BackgroundEffect from './components/BackgroundEffect';

import Home          from './pages/Home';
import Products      from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Auth          from './pages/Auth';
import AdminLogin    from './pages/AdminLogin';
import Cart          from './pages/Cart';
import Admin         from './pages/Admin';
import Profile       from './pages/Profile';

function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      <BackgroundEffect />
      <Navbar />

      <main className="flex-grow pt-16 relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public routes */}
            <Route path="/"            element={<Home />} />
            <Route path="/products"    element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart"        element={<Cart />} />
            
            {/* Login & Sign Up */}
            <Route path="/auth"        element={<Auth />} />
            
            {/* Admin Login (Isolated) */}
            <Route path="/admin-login" element={<AdminLogin />} />

            {/* Protected routes */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />

            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}>
                <Admin />
              </ProtectedRoute>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      <FooterWrapper />
    </div>
  );
}

// Sub-component to handle conditional Footer rendering
const FooterWrapper = () => {
  const location = useLocation();
  const hideFooterOn = ['/auth', '/admin-login', '/admin'];
  if (hideFooterOn.includes(location.pathname)) return null;
  return <Footer />;
};


export default App;
