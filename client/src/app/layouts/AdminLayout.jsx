
import { Outlet, useLocation } from "react-router";
import AdminSidebar from "../../features/admin/components/AdminSidebar";
import AdminNavbar from "../../features/admin/components/AdminNavbar";


const AdminLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">

      <AdminSidebar />

      <div className="min-h-screen pl-64">
        <AdminNavbar />

        <main>
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
