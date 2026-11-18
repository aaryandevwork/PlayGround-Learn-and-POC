import React, { useState } from "react";
import { useNavigate } from "react-router";

export default function NavBar() {
  const [active, setActive] = useState("Features");
  const navigate = useNavigate();

  const links = [
    { name: "Features", path: "/features" },
    { name: "Problems", path: "/student/questions" },
    { name: "Python-IDE", path: "/student/python" },
    { name: "SQL-IDE", path: "/student/sql/question" },
    { name: "dashboard", path: "/student/dashboard" },
  ];

  return (
    <header className="w-full bg-white border-b border-slate-200 px-6">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
        {/* Left: Logo + Links */}
        <div className="flex items-center gap-10">
          {/* PlayGround Logo */}
          <button
            onClick={() => {
              setActive("Features");
              navigate("/");
            }}
            className="flex items-center gap-2.5 bg-transparent border-none cursor-pointer"
          >
            <div className="w-7 h-7 rounded-md bg-[#4338ca] flex items-center justify-center text-white">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <rect
                  x="2.25"
                  y="2.75"
                  width="15.5"
                  height="14.5"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M8.25 6.85L13.25 10L8.25 13.15V6.85Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-slate-900">Play</span>
              <span className="text-[#4338ca]">Ground</span>
            </span>
          </button>

          {/* Navigation Links with navigate */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  navigate(item.path);
                }}
                className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none ${
                  active === item.name ? 'text-[#4338ca]' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.name}
              </button>
            ))}

            {/* <button
              onClick={() => navigate("/student/")}
              className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Features
            </button>
            <button
              onClick={() => navigate("/student/questions")}
              className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Problems
            </button>
            <button
              onClick={() => navigate("/student/python")}
              className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Python-IDE
            </button>
            <button
              onClick={() => navigate("/student/sql/question")}
              className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-slate-900'
                }`}
            >
              SQL-IDE
            </button>
            <button
              onClick={() => navigate("/student/dashboard")}
              className={`text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-slate-900'
                }`}
            >
              dashboard
            </button> */}
          </nav>
        </div>

        {/* Right: Buttons & Profile */}
        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/practice")}
            className="px-4 py-2 rounded-lg bg-[#4338ca] hover:bg-[#3730a3] text-white text-sm font-semibold cursor-pointer border-none"
          >
            Start Practicing
          </button>

          <button
            onClick={() => navigate("/profile")}
            aria-label="Profile"
            className="w-9 h-9 rounded-full bg-[#4338ca] hover:bg-[#3730a3] text-white flex items-center justify-center cursor-pointer border-none"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
              <circle
                cx="10"
                cy="7"
                r="2.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M5.5 15c0-2.2 2-3.75 4.5-3.75s4.5 1.55 4.5 3.75"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
