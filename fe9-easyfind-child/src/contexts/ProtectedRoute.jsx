/**
 * Demo Mode ProtectedRoute
 * Since auth is now purely client-side (localStorage), we just check the
 * local auth state. No backend ping required.
 */
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/role-select" replace />;
  }

  return children;
};

export default ProtectedRoute;
