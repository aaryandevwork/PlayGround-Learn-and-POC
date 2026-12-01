
import { Outlet } from "react-router";
import AdminSidebar from "../../features/admin/components/AdminSidebar";
import AdminNavbar from "../../features/admin/components/AdminNavbar";


const AdminLayout = () => {

  return (
    <div className="min-h-screen bg-(--bg-app) text-(--text-primary)">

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
