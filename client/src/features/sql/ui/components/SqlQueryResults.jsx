const formatSQLValue = (value) => {
  if (typeof value === "string" && /^-?\d+\.\d+$/.test(value)) {
    const number = Number(value);
    if (Number.isFinite(number)) return number.toString();
  }
  return value === null ? "NULL" : String(value ?? "");
};

/**
 * Displays SQL execution errors or the tabular query result set.
 */
const SqlQueryResults = ({ columns, rows, executionError, isRunning }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      {/* Result Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] px-4 py-3">
        <div>
          <h3 className="font-semibold text-[var(--text-primary)]">
            Query Results
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Output from Run SQL
          </p>
        </div>

        {columns.length > 0 && !executionError && (
          <span className="rounded-full bg-[var(--bg-success-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-success)]">
            {rows.length} Rows
          </span>
        )}
      </div>

      {/* Query Error */}
      {executionError ? (
        <div className="m-4 rounded-lg border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-sm text-[var(--color-danger)]">
          <p className="font-semibold">Query Error</p>
          <p className="mt-2">{executionError}</p>
        </div>
      ) : columns.length > 0 ? (
        /* Result Table */
        <div className="overflow-x-auto p-4">
          <div className="overflow-hidden rounded-lg border border-[var(--border-default)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-muted)]">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column}
                      className="border-b border-[var(--border-default)] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length > 0 ? (
                  rows.map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-[var(--border-default)] last:border-0 transition-colors hover:bg-[var(--bg-hover)]"
                    >
                      {columns.map((column) => (
                        <td
                          key={column}
                          className="px-4 py-3 text-[var(--text-secondary)]"
                        >
                          {formatSQLValue(row[column])}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-4 py-8 text-center text-[var(--text-muted)]"
                    >
                      Query executed successfully. No rows returned.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {rows.length} rows returned
          </p>
        </div>
      ) : (
        <div className="flex min-h-36 items-center justify-center text-sm text-[var(--text-muted)]">
          {isRunning ? "Executing query..." : "Run a query to see results."}
        </div>
      )}
    </div>
  );
};

export default SqlQueryResults;
