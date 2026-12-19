import { Outlet } from "react-router"
import DashboardSidebar from "../../features/dashboard/ui/components/DashboardSidebar";
import DashboardNavbar from "../../features/dashboard/ui/components/DashboardNavbar";

const StudentLayout = () => {
    return (
        <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <DashboardSidebar />

      <div className="ml-64 min-h-screen">
        <DashboardNavbar />

        <main className="pt-16">
          <Outlet />
        </main>
      </div>
    </div>
    )
}

export default StudentLayout;