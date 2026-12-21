import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Activity } from "lucide-react";
import ActivityFeed from "../components/ActivityFeed";
import DashboardHeader from "../components/DashboardHeader";
import DashboardPanel from "../components/DashboardPanel";
import DashboardStats from "../components/DashboardStats";
import ExecutionServices from "../components/ExecutionServices";
import QuestionOverview from "../components/QuestionOverview";
import QuickActions from "../components/QuickActions";
import RecentSubmissions from "../components/RecentSubmissions";
import { getAdminDashboard } from "../services/adminDashboardApi.js";

export default function AdminDashboardPage() {
  const navigate = useNavigate();

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getAdminDashboard();
        setDashboardData(response.data);
      } catch (requestError) {
        console.error("Dashboard fetch error:", requestError);
        setError(
          requestError.response?.data?.message || "Failed to load dashboard data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen space-y-5 bg-[var(--bg-app)] p-4 sm:p-6 lg:p-8">
      <DashboardHeader today={today} onNavigate={handleNavigation} />

      <DashboardStats
        data={dashboardData?.stats}
        loading={loading}
        error={error}
      />

      <QuickActions onNavigate={handleNavigation} />

      <div className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-[1.8fr_0.9fr]">
        <div className="space-y-5">
          <RecentSubmissions
            submissions={dashboardData?.recentSubmissions || []}
            loading={loading}
          />

          <DashboardPanel
            title="Submission Activity"
            subtitle="Submission trends will appear here after connecting historical data."
          >
            <div className="flex h-36 items-center justify-center rounded-lg bg-[var(--bg-muted)]">
              <div className="text-center">
                <Activity
                  size={28}
                  className="mx-auto text-indigo-500"
                />
                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  Analytics coming soon
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Historical submission data is required.
                </p>
              </div>
            </div>
          </DashboardPanel>
        </div>

        <div className="space-y-5">
          <QuestionOverview
            data={dashboardData?.questionOverview}
            loading={loading}
          />
          <ExecutionServices />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
