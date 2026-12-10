import { Link, useLocation, useNavigate } from "react-router";
import {
  LayoutGrid,
  Terminal,
  FileCheck,
  Trophy,
  User,
  Code2,
  Database,
  BookOpen,
  LogOut,
  Radio,
} from "lucide-react";
import { useAuth } from "../../../auth/hooks/useAuth";

export default function DashboardSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutGrid,
      path: "/student/dashboard",
      activePaths: ["/student/dashboard", "/student"],
    },
    {
      label: "Problems",
      icon: Terminal,
      path: "/student/questions",
      activePaths: ["/student/questions"],
    },
    {
      label: "My Submissions",
      icon: FileCheck,
      path: "/student/submissions",
      activePaths: ["/student/submissions"],
    },
    {
      label: "Leaderboard",
      icon: Trophy,
      path: "/student/leaderboard",
      activePaths: ["/student/leaderboard"],
    },
    {
      label: "Profile",
      icon: User,
      path: "/student/questions",
      activePaths: ["/student/profile"],
    },
  ];

  const tracks = [
    {
      label: "Python",
      icon: Code2,
      path: "/student/codeEditor/python",
      count: 210,
      iconColor: "text-[#3525cd]",
    },
    {
      label: "SQL",
      icon: Database,
      path: "/student/codeEditor/sql/question",
      count: 110,
      iconColor: "text-[#4648d4]",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between border-r border-[#eaedff]">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-[#eaedff]/60">
          <Link to="/student/dashboard" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#3525cd] flex items-center justify-center text-white font-bold text-sm shadow-sm">
              PG
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#131b2e] tracking-tight leading-none text-base">
                PlayGround
              </span>
              <span className="text-[11px] text-[#464555] font-mono mt-0.5">
                v2.4 • Python &amp; SQL
              </span>
            </div>
          </Link>
        </div>

        {/* Section Label: Workspace */}
        <div className="px-4 pt-4 pb-2">
          <div className="px-2 font-mono text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
            Workspace
          </div>
        </div>

        {/* Nav Links */}
        <nav className="px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.activePaths.includes(location.pathname);

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${isActive
                    ? "bg-[#eaedff] text-[#3525cd] font-semibold shadow-xs"
                    : "text-[#464555] hover:bg-[#f2f3ff] hover:text-[#131b2e]"
                  }`}
              >
                <Icon size={18} className={isActive ? "text-[#3525cd]" : "text-[#777587]"} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Tracks Section */}
          <div className="px-2 pt-4 pb-1 font-mono text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
            Tracks
          </div>

          {tracks.map((track) => {
            const Icon = track.icon;
            const isActive = location.pathname.startsWith(track.path);

            return (
              <Link
                key={track.label}
                to={track.path}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${isActive
                    ? "bg-[#eaedff] text-[#3525cd] font-semibold"
                    : "text-[#464555] hover:bg-[#f2f3ff] hover:text-[#131b2e]"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={track.iconColor} />
                  <span>{track.label}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-[#eaedff] text-[11px] font-mono font-medium text-[#464555]">
                  {track.count}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Resources & Logout */}
      <div className="p-3 flex flex-col gap-1 border-t border-[#eaedff]/60">
        <div className="px-2 py-1 font-mono text-[11px] font-semibold text-[#777587] uppercase tracking-wider">
          Resources
        </div>

        <Link
          to="/student/questions"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[#464555] hover:bg-[#f2f3ff] hover:text-[#131b2e] transition-colors"
        >
          <BookOpen size={18} className="text-[#777587]" />
          <span>Course Labs</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors w-full text-left"
        >
          <LogOut size={18} className="text-red-500" />
          <span>Sign Out</span>
        </button>

        {/* Sandbox Node Status indicator */}
        <div className="mt-2 p-2.5 rounded-xl bg-[#f2f3ff] flex items-center justify-between border border-[#eaedff]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <span className="font-mono text-[11px] text-[#464555]">
              Sandbox Node 4
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-emerald-700">
            Online
          </span>
        </div>
      </div>
    </aside>
  );
}
