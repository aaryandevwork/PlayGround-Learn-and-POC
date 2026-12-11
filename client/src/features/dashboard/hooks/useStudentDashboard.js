import { useEffect, useState } from "react";
import { getStudentDashboardStats } from "../api/dashboard.api";

const useStudentDashboard = () => {
  const [stats, setStats] = useState({
    totalQuestions: 0,
    pythonQuestions: 0,
    sqlQuestions: 0,
    totalSolved: 0,
    completionPercentage: 0,
    totalSubmissions: 0,
    acceptedSubmissions: 0,
    acceptanceRate: 0,
    pythonSolved: 0,
    sqlSolved: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getStudentDashboardStats();

        if (!cancelled) {
          setStats(data);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error.response?.data?.message ||
              "Failed to fetch dashboard statistics"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    stats,
    loading,
    error,
  };
};

export default useStudentDashboard;
