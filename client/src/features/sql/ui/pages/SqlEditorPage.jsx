
import { lazy, Suspense, useState } from "react";
import axios from "axios";
import {
  Play,
  Clock,
  Database,
  Table2,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const Editor = lazy(() =>
  import("@monaco-editor/react").then((module) => ({
    default: module.default,
  })),
);

const SqlEditorPage = () => {
  const [query, setQuery] = useState(
    "SELECT table_name\nFROM information_schema.tables\nWHERE table_schema = 'public'\nORDER BY table_name;"
  );

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const executeSQL = async () => {
    if (!query.trim()) {
      setError("Please enter a SQL query.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        "http://localhost:3000/api/code/sql",
        { query },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Backend response: { success: true, data: {...} }
      setResult(response.data.data);
    } catch (err) {
      console.error("SQL Error:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Something went wrong while executing the query."
      );
    } finally {
      setLoading(false);
    }
  };

  const rows = result?.rows ?? [];
  const columns = result?.columns ?? [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-white">
              SQL Playground
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Write and execute PostgreSQL queries
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">
              PostgreSQL
            </span>
          </div>
        </div>
      </header>

      <main className="grid min-h-[calc(100vh-81px)] grid-cols-1 lg:grid-cols-[250px_1fr]">
        {/* Sidebar */}
        <aside className="border-b border-slate-800 bg-slate-900 lg:border-b-0 lg:border-r">
          <div className="p-5">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Database
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Database size={17} className="text-emerald-400" />
                <h2 className="text-base font-semibold text-white">
                  coding_platform
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                PostgreSQL Database
              </p>
            </div>

            <div className="mb-3 flex items-center gap-2">
              <Table2 size={15} className="text-slate-400" />
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tables
              </p>
            </div>

            <p className="text-xs leading-5 text-slate-500">
              Run the information_schema query to view available tables.
            </p>
          </div>
        </aside>

        {/* Workspace */}
        <section className="flex min-w-0 flex-col">
          {/* Editor */}
          <div className="border-b border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3">
              <div>
                <span className="text-sm font-medium text-white">
                  SQL Editor
                </span>
                <span className="ml-3 rounded bg-slate-800 px-2 py-1 text-xs text-slate-400">
                  PostgreSQL
                </span>
              </div>

              <button
                onClick={executeSQL}
                disabled={loading}
                className="flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Play size={15} />
                )}
                {loading ? "Running..." : "Run SQL"}
              </button>
            </div>

            <div className="bg-[#1e1e1e]">
              <Suspense
                fallback={
                  <div className="flex h-[360px] items-center justify-center text-sm text-slate-400">
                    Loading SQL editor...
                  </div>
                }
              >
                <Editor
                  height="360px"
                  defaultLanguage="sql"
                  theme="vs-dark"
                  value={query}
                  onChange={(value) => setQuery(value || "")}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    padding: { top: 16 },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                  }}
                />
              </Suspense>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-5 py-3">
              <span className="text-sm font-medium text-white">
                Query Result
              </span>

              {result && (
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="rounded bg-slate-800 px-2 py-1">
                    {result.command || "SQL"}
                  </span>
                  <span>
                    {result.rowCount ?? rows.length} rows
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} />
                    {result.executionTime ?? 0} ms
                  </span>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="m-5 flex gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-red-400"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                    Query Error
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex min-h-[200px] items-center justify-center gap-2 text-sm text-slate-400">
                <Loader2 size={18} className="animate-spin" />
                Executing query...
              </div>
            )}

            {/* No result */}
            {!error && !loading && result && rows.length === 0 && (
              <div className="flex min-h-[220px] flex-col items-center justify-center gap-3">
                <CheckCircle2 size={30} className="text-emerald-400" />
                <p className="text-sm font-medium text-white">
                  Query executed successfully
                </p>
                <p className="text-xs text-slate-500">
                  {result.command === "SELECT"
                    ? "No rows found."
                    : `${result.command || "Query"} completed successfully.`}
                </p>
              </div>
            )}

            {/* Initial state */}
            {!error && !loading && !result && (
              <div className="flex min-h-[220px] items-center justify-center">
                <div className="text-center">
                  <Database
                    size={30}
                    className="mx-auto mb-3 text-slate-600"
                  />
                  <p className="text-sm font-medium text-slate-400">
                    No results yet
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Write a query and click Run SQL
                  </p>
                </div>
              </div>
            )}

            {/* Dynamic Result Table */}
            {!error && !loading && result && rows.length > 0 && (
              <div className="overflow-x-auto p-5">
                <div className="overflow-hidden rounded-lg border border-slate-800">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-900">
                      <tr>
                        {columns.map((column) => (
                          <th
                            key={column}
                            className="border-b border-slate-800 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((row, index) => (
                        <tr
                          key={index}
                          className="border-b border-slate-800 last:border-b-0 hover:bg-slate-900/70"
                        >
                          {columns.map((column) => (
                            <td
                              key={column}
                              className="px-4 py-3 text-slate-300"
                            >
                              {row[column] === null
                                ? "NULL"
                                : String(row[column] ?? "")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SqlEditorPage;
