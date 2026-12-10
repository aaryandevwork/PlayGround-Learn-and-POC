
const LeaderboardTable = ({ leaderboard }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4">Rank</th>
            <th className="p-4">Student</th>
            <th className="p-4 text-right">Points</th>
          </tr>
        </thead>

        <tbody>
          {leaderboard.map((student) => (
            <tr
              key={student.userId}
              className="border-t border-gray-200"
            >
              <td className="p-4 font-semibold">
                {student.rank}
              </td>

              <td className="p-4">
                {student.name}
              </td>

              <td className="p-4 text-right font-semibold">
                {student.totalPoints}
              </td>
            </tr>
          ))}

          {leaderboard.length === 0 && (
            <tr>
              <td colSpan="3" className="p-6 text-center text-gray-500">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderboardTable;
