
import { useNavigate } from "react-router";


const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Code<span className="text-emerald-400">Lab</span>
            </h1>

            <p className="text-xs text-slate-500">
              Coding Practice Platform
            </p>
          </div>

          <div className="hidden text-sm text-slate-400 sm:block">
            Practice • Execute • Learn
          </div>

        </div>
      </nav>


      {/* Hero */}
      <main className="mx-auto flex min-h-[calc(100vh-81px)] max-w-7xl items-center px-6 py-16">

        <div className="w-full">

          {/* Hero content */}
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-400">

              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              Coding Practice Environment

            </div>


            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">

              Write Code.
              <span className="block text-emerald-400">
                Run. Learn. Improve.
              </span>

            </h2>


            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">

              Practice programming and SQL queries in an interactive
              environment built for learning and experimentation.

            </p>

          </div>


          {/* Editor Cards */}
          <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">


            {/* Python */}
            <button
              onClick={() => navigate("/python")}
              className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900/80"
            >

              <div className="mb-6 flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
                  🐍
                </div>

                <span className="text-slate-600 transition group-hover:text-emerald-400">
                  →
                </span>

              </div>


              <h3 className="text-xl font-semibold">
                Python Editor
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Write and execute Python programs in an isolated
                execution environment.
              </p>


              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-emerald-400">
                Open Python Editor
                <span className="transition group-hover:translate-x-1">
                  →
                </span>
              </div>

            </button>


            {/* SQL */}
            <button
              onClick={() => navigate("/sql")}
              className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900/80"
            >

              <div className="mb-6 flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-xl">
                  🗄️
                </div>

                <span className="text-slate-600 transition group-hover:text-emerald-400">
                  →
                </span>

              </div>


              <h3 className="text-xl font-semibold">
                SQL Editor
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Practice PostgreSQL queries and view your results
                instantly in a dynamic table.
              </p>


              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-emerald-400">
                Open SQL Editor
                <span className="transition group-hover:translate-x-1">
                  →
                </span>
              </div>

            </button>

          </div>


          {/* Bottom info */}
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-slate-600">

            <span>⚡ Fast Execution</span>
            <span>🔒 Isolated Python</span>
            <span>🗄️ PostgreSQL</span>
            <span>💻 Monaco Editor</span>

          </div>

        </div>

      </main>

    </div>
  );
};

export default HomePage;