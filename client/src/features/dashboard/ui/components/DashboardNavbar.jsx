import { useState } from "react";
import { Search, Bell, User } from "lucide-react";
import { useAuth } from "../../../auth/hooks/useAuth";

export default function DashboardNavbar({ onSearch }) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const displayName = user?.name || "Alex";
  const displayRole = user?.role ? `${user.role.toUpperCase()} • Year 3` : "CS Year 3";

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-[#faf8ff]/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 px-8 flex items-center justify-between gap-4 border-b border-[#eaedff]">
      {/* Left: Greeting and Class Tag */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="text-base font-semibold text-[#131b2e] tracking-tight">
            Welcome back, {displayName}!
          </span>
          <span className="text-base">👋</span>
        </div>
        {/* <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#eaedff] text-[#464555] font-mono text-[11px] font-medium border border-[#dae2fd]">
          Fall 2024 • CS-301
        </span> */}
      </div>

      {/* Right: Search, Notification, Profile */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        {/* <div className="relative hidden md:flex items-center">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border border-[#eaedff] text-[#464555]">
            <Search size={16} className="text-[#777587]" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search problems, tags, SQL..."
              className="bg-transparent border-0 outline-none text-[#131b2e] text-xs w-56 placeholder:text-[#94a3b8]"
            />
            <kbd className="font-mono text-[10px] bg-[#eaedff] px-1.5 py-0.5 rounded text-[#464555] font-semibold border border-[#dae2fd]">
              ⌘K
            </kbd>
          </div>
        </div> */}

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-xl text-[#464555] hover:bg-[#f2f3ff] hover:text-[#131b2e] transition-colors"
        >
          <Bell size={19} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3 pl-3 border-l border-[#eaedff]">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-[#131b2e] leading-tight">
              {displayName}
            </span>
            <span className="font-mono text-[10px] text-[#777587]">
              {displayRole}
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#3525cd] text-white flex items-center justify-center font-bold text-xs shadow-xs">
            {displayName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
