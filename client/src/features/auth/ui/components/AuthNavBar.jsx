import {
  Code2,
  UserRound
} from "lucide-react";
import { useNavigate } from "react-router";

const AuthNavBar = () => {

      const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <div to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm">
              <Code2 size={20} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight">PlayGround</span>
              <span className="hidden rounded bg-indigo-50 px-2 py-1 text-[9px] font-bold tracking-wider text-indigo-700 sm:inline-flex">
                STUDENT PORTAL
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-500 md:flex">
            <p onClick={() => navigate("/")} className="font-bold text-indigo-700 hover:text-indigo-800">
                Sign In
            </p>
            <p className="transition font-semibold hover:text-slate-900">
              Documentation
            </p>
            <p  className="transition font-semibold hover:text-slate-900">
              Student Community
            </p>
          </nav>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-700 text-white">
            <UserRound size={17} />
          </div>
        </div>
      </header>
    )
}


export default AuthNavBar;