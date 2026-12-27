import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { isSuperAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08080A] text-red-400 text-sm font-mono">
        Verifying access...
      </div>
    );
  }

  if (!isSuperAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
