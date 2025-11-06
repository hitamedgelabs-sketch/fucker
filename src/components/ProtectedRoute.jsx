import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ allow, redirect = '/auth/login' }) => {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to={redirect} state={{ from: location }} replace />;
  }
  if (Array.isArray(allow) && !allow.includes(user.role)) {
    return <Navigate to={`/${user.role}`} replace />;
  }
  if (typeof allow === 'string' && user.role !== allow) {
    return <Navigate to={`/${user.role}`} replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
