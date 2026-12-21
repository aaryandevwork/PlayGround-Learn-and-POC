import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";
import PageLoader from "../../shared/ui/components/PageLoader";

const AdminProtected = () => {
  const { isAuthenticated, initializing, user } = useAuth();
  const location = useLocation();

  if (initializing) {
    return <PageLoader message="Verifying admin access..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/student/" replace />;
  }

  return <Outlet />;
};

export default AdminProtected;
