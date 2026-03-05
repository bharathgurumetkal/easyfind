/**
 * Demo Mode ProtectedRoute for Admin Frontend
 *
 * In demo mode, ALL admin routes are accessible without any auth check.
 * Authentication is simulated — the admin user is treated as always logged in.
 */
const ProtectedRoute = ({ children }) => {
  // In demo mode, just render children directly — no auth checks needed.
  return children;
};

export default ProtectedRoute;