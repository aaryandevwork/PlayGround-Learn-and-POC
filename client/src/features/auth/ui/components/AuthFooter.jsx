const AuthFooter = () => {
    return (
        <footer className="w-full bg-white shadow-[0_-1px_6px_rgba(0,0,0,0.02)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#464555]">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>
            <strong className="text-indigo-700">PlayGround</strong> © 2026 · Student Coding Platform
          </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#131b2e] transition-colors">
              Help Center
            </a>

            <a href="#" className="hover:text-[#131b2e] transition-colors">
              Privacy & Terms
            </a>

            <span className="text-[11px] px-2 py-1 bg-[#eaedff] text-[#464555]">
              v2.4.0-stable
            </span>
          </div>
        </div>
      </footer>
    )
}

export default AuthFooter;