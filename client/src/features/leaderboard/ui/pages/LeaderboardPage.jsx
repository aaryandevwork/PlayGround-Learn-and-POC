import useLeaderboard from "../../hooks/useLeaderboard";
import LeaderboardError from "../components/LeaderboardError";
import LeaderboardLoading from "../components/LeaderboardLoading";
import LeaderboardTable from "../components/LeaderboardTable";


const LeaderboardPage = () => {
  const { leaderboard, loading, error } = useLeaderboard();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Leaderboard</h1>
        <p className="mt-1 text-gray-500">
          See how you rank among other students.
        </p>
      </div>

      {loading ? (
        <LeaderboardLoading />
      ) : error ? (
        <LeaderboardError message={error} />
      ) : (
        <LeaderboardTable leaderboard={leaderboard} />
      )}
    </div>
  );
};

export default LeaderboardPage;
