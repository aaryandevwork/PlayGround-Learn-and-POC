import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

const SqlEditorPage = () => {

 const [query, setQuery] = useState("SELECT * FROM employees;");

  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const executeSQL = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post("http://localhost:3000/api/code/sql", {
        query,
      });

      setRows(response.data.rows);
    } catch (error) {
      setRows([]);

      console.log(error.response);
      setError(
        error.response?.data?.message ||
          "Something went wrong while executing the query.",
      );
    } finally {
      setLoading(false);
    }
  };


    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-white">SQL Playground</h1>

            <p className="mt-1 text-sm text-slate-400">
              Write and execute SQL queries
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            <span className="text-xs font-medium text-emerald-400">
              PostgreSQL Connected
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="grid min-h-[calc(100vh-81px)] grid-cols-1 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="border-b border-slate-800 bg-slate-900 lg:border-b-0 lg:border-r">
          <div className="p-5">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Database
              </p>

              <h2 className="mt-2 text-base font-semibold text-white">
                Employee Database
              </h2>

              <p className="mt-1 text-sm text-slate-400">coding_platform</p>
            </div>

            {/* Table */}
            <div className="rounded-lg border border-slate-800 bg-slate-950">
              <div className="border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm">▾</span>

                  <span className="text-sm font-medium text-white">
                    employees
                  </span>
                </div>
              </div>

              {/* Columns */}
              <div className="p-3">
                <div className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-slate-900">
                  <span className="text-sm text-slate-300">id</span>

                  <span className="text-xs text-slate-500">INTEGER</span>
                </div>

                <div className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-slate-900">
                  <span className="text-sm text-slate-300">name</span>

                  <span className="text-xs text-slate-500">VARCHAR</span>
                </div>

                <div className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-slate-900">
                  <span className="text-sm text-slate-300">salary</span>

                  <span className="text-xs text-slate-500">INTEGER</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Workspace */}
        <section className="flex min-w-0 flex-col">
          {/* Editor Section */}
          <div className="border-b border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-white">
                  SQL Editor
                </span>

                <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                  PostgreSQL
                </span>
              </div>

              <button
                onClick={executeSQL}
                disabled={loading}
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Running..." : "▶ Run SQL"}
              </button>
            </div>

            {/* Monaco */}
            <div className="bg-[#1e1e1e]">
              <Editor
                height="360px"
                defaultLanguage="sql"
                theme="vs-dark"
                value={query}
                onChange={(value) => setQuery(value || "")}
                options={{
                  minimap: {
                    enabled: false,
                  },

                  fontSize: 14,

                  padding: {
                    top: 16,
                  },

                  scrollBeyondLastLine: false,

                  automaticLayout: true,

                  tabSize: 2,
                }}
              />
            </div>
          </div>

          {/* Result Section */}
          <div className="flex-1 bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-white">
                  Query Result
                </span>

                {rows.length > 0 && (
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    {rows.length} rows
                  </span>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="m-5 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                  Query Error
                </p>

                <p className="mt-2 text-sm text-red-300">{error}</p>
              </div>
            )}

            {/* Empty */}
            {!error && rows.length === 0 && !loading && (
              <div className="flex min-h-[220px] items-center justify-center">
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-400">
                    No results yet
                  </p>

                  <p className="mt-1 text-xs text-slate-600">
                    Write a query and click Run SQL
                  </p>
                </div>
              </div>
            )}

            {/* Result Table */}
            {!error && rows.length > 0 && (
              <div className="overflow-x-auto p-5">
                <div className="overflow-hidden rounded-lg border border-slate-800">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-900">
                      <tr>
                        {Object.keys(rows[0]).map((column) => (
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
                          {Object.keys(row).map((column) => (
                            <td
                              key={column}
                              className="px-4 py-3 text-slate-300"
                            >
                              {row[column] === null
                                ? "NULL"
                                : String(row[column])}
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
    )
}

export default SqlEditorPage;