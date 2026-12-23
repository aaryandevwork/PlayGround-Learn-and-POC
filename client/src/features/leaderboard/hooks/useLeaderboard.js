
import { useEffect, useState } from "react";
import { getLeaderboard } from "../api/leaderboard.api";

const useLeaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [pagination, setPagination] = useState(null);
const [currentUserStats, setCurrentUserStats] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getLeaderboard({ page, limit });

        if (response.success) {
          setLeaderboard(response.data);
          setPagination(response.pagination);
          setCurrentUserStats(response.currentUserStats ?? null);
        } else {
          setError("Failed to fetch leaderboard");
        }
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Something went wrong while fetching leaderboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [page, limit]);

  const nextPage = () => {
    if (pagination?.hasNextPage) {
      setPage((prev) => prev + 1);
    }
  };

  const previousPage = () => {
    if (pagination?.hasPrevPage) {
      setPage((prev) => prev - 1);
    }
  };

  const totalPages = pagination?.totalPages ?? 0;
  const firstVisiblePage = Math.max(
    1,
    Math.min(page - 1, totalPages - 2),
  );
  const visiblePageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => firstVisiblePage + index,
  );
  const lastVisiblePage =
    visiblePageNumbers[visiblePageNumbers.length - 1] || 0;
  const paginationItems = [];

  if (firstVisiblePage > 1) {
    paginationItems.push(1);
    if (firstVisiblePage > 2) {
      paginationItems.push("start-ellipsis");
    }
  }

  paginationItems.push(...visiblePageNumbers);

  if (lastVisiblePage < totalPages - 1) {
    paginationItems.push("end-ellipsis");
  }
  if (lastVisiblePage < totalPages) {
    paginationItems.push(totalPages);
  }

  return {
    leaderboard,
    currentUserStats,
    pagination,
    page,
    loading,
    error,
    paginationItems,
    goToPage: setPage,
    nextPage,
    previousPage,
  };
};

export default useLeaderboard;
