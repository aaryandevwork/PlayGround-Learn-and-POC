import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";

const PublicProtected = () => {
  const { isAuthenticated, initializing, user } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf8ff] text-[#131b2e]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#3525cd] border-t-transparent" />
          <p className="text-sm font-medium text-slate-500">Checking authentication...</p>
        </div>
      </div>
    );
  }

   if (isAuthenticated) {
    const redirectPath =
      user?.role === "admin" ? "/admin/" : "/student/";

    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default PublicProtected;
