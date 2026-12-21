import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";
import PageLoader from "../../shared/ui/components/PageLoader";

const PublicProtected = () => {
  const { isAuthenticated, initializing, user } = useAuth();

  if (initializing) {
    return <PageLoader message="Checking authentication..." />;
  }

   if (isAuthenticated) {
    const redirectPath =
      user?.role === "admin" ? "/admin/" : "/student/";

    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default PublicProtected;
