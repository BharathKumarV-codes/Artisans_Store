// ProtectedRoute.jsx - Redirects unauthenticated users to the correct login page
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Wrap any route that requires a logged-in user.
 *
 * adminOnly: if true, checks that user.role === 'admin'
 *   - Unauthenticated → /admin-login
 *   - Authenticated but not admin → /
 *
 * Default (customer):
 *   - Unauthenticated → /auth  (remembers destination for redirect after login)
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    if (adminOnly) {
      // Admin routes: unauthenticated → admin login page (not customer auth)
      return <Navigate to="/admin-login" replace />;
    }
    // Customer routes: go to customer login and remember where they wanted to go
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    // Logged in as customer but tried to access admin area
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
