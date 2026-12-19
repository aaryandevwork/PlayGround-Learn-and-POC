
const LeaderboardError = ({ message }) => {
  return (
    <div className="py-10 text-center text-[var(--color-danger)]">
      {message}
    </div>
  );
};

export default LeaderboardError;
