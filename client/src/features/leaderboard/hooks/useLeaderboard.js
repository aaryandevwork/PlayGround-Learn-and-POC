
import { useEffect, useState } from "react";
import { getLeaderboard } from "../api/leaderboard.api";

const useLeaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getLeaderboard();

        if (response.success) {
          setLeaderboard(response.data);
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
  }, []);

  return { leaderboard, loading, error };
};

export default useLeaderboard;
