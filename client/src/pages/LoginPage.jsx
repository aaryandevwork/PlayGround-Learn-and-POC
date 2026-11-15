
import { useState } from "react";

import {
  User,
  Zap,
  AtSign,
  Eye,
  EyeOff,
  ArrowRight,
  Flame,
  Timer,
  CircleCheck,
  Terminal,
  Gauge,
  BadgeCheck,
  GraduationCap,
} from "lucide-react";

// Reusable Feature Card
const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="w-8 h-8 rounded bg-[#e2e7ff] flex items-center justify-center text-[#3525cd] mb-2">
        <Icon size={18} />
      </div>

      <div className="font-semibold text-base">{title}</div>

      <p className="text-sm leading-5 text-[#464555] mt-1">
        {description}
      </p>
    </div>
  );
};

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend authentication will be connected here later.
    console.log({
      email,
      password,
      rememberDevice,
    });

    console.log("before feature based frontend restructuring");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ff] text-[#131b2e] font-[Inter,sans-serif]">

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-[1440px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <span className="font-bold text-lg tracking-tight">
              CodeLab
            </span>

            <span className="hidden sm:inline-block text-[11px] bg-[#eaedff] text-[#464555] px-2 py-1">
              STUDENT PORTAL
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a
              href="/login"
              className="text-[#3525cd] font-semibold"
            >
              Sign In
            </a>

            <a
              href="#"
              className="text-[#464555] hover:text-[#131b2e] transition-colors"
            >
              Documentation
            </a>

            <a
              href="#"
              className="text-[#464555] hover:text-[#131b2e] transition-colors"
            >
              Student Community
            </a>
          </nav>

          <div className="w-9 h-9 rounded-full bg-[#3525cd] flex items-center justify-center text-white">
            <User size={20} />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full pt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 min-h-[calc(100vh-8rem)] flex items-center">

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* LEFT: Login Form */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center max-w-lg mx-auto lg:mx-0 w-full py-4">

              {/* Live Status */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-[#eaedff] text-[#3525cd] text-[11px] font-semibold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#3525cd] animate-pulse" />
                  Daily Challenge #142 Live
                </span>

                <span className="text-xs text-[#464555] flex items-center gap-1">
                  <Zap size={14} className="text-[#005338]" />
                  Python 3.12 • TS 5.4
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Welcome back, developer
              </h1>

              <p className="text-sm sm:text-base leading-6 text-[#464555] mt-2 mb-7">
                Sign in to track your streaks, solve algorithmic challenges,
                and execute unit tests in your sandboxed container.
              </p>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4 mb-6">

                {/* GitHub */}
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-white rounded shadow-sm hover:bg-[#f2f3ff] transition active:scale-[0.99]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>

                  <span className="text-sm font-medium">
                    GitHub
                  </span>
                </button>

                {/* Google */}
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-white rounded shadow-sm hover:bg-[#f2f3ff] transition active:scale-[0.99]"
                >
                  <span className="font-bold text-lg text-[#4285F4]">
                    G
                  </span>

                  <span className="text-sm font-medium">
                    Google
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-[#dae2fd]" />

                <span className="text-[11px] uppercase tracking-wider text-[#464555] whitespace-nowrap">
                  Or continue with email
                </span>

                <div className="flex-1 h-px bg-[#dae2fd]" />
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">

                {/* Email */}
                <div>
                  <label
                    htmlFor="studentEmail"
                    className="block text-sm font-semibold mb-2"
                  >
                    Student Email
                  </label>

                  <div className="relative">
                    <input
                      id="studentEmail"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@university.edu or dev@codelab.com"
                      className="w-full px-4 py-3 pr-11 bg-white rounded shadow-sm text-sm placeholder:text-[#c7c4d8] focus:outline-none focus:ring-2 focus:ring-[#3525cd]"
                    />

                    <AtSign
                      size={20}
                      className="absolute right-3 top-3 text-[#464555] pointer-events-none"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="studentPassword"
                      className="text-sm font-semibold"
                    >
                      Password
                    </label>

                    <a
                      href="#"
                      className="text-sm text-[#3525cd] hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>

                  <div className="relative">
                    <input
                      id="studentPassword"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 pr-12 bg-white rounded shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#3525cd]"
                    />

                    <button
                      type="button"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-[#464555] hover:text-[#131b2e]"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-[#464555]">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={(e) =>
                        setRememberDevice(e.target.checked)
                      }
                      className="w-4 h-4 accent-[#3525cd]"
                    />

                    Remember me for 30 days
                  </label>

                  <span className="text-[11px] bg-[#f2f3ff] text-[#464555] px-2 py-1">
                    SSL 256-bit
                  </span>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-[#3525cd] hover:bg-[#3323cc] text-white rounded font-semibold shadow-md transition active:scale-[0.99] group"
                >
                  Sign In to CodeLab

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>

              {/* Register */}
              <div className="mt-7 text-center text-sm text-[#464555]">
                Don't have a student account?

                <a
                  href="/register"
                  className="font-semibold text-[#3525cd] hover:underline ml-1"
                >
                  Create free student account
                </a>
              </div>

              {/* Institution Login */}
              <div className="mt-5 p-3 rounded bg-[#f2f3ff] flex items-center gap-2 text-sm text-[#464555]">
                <GraduationCap
                  size={20}
                  className="text-[#3525cd] shrink-0"
                />

                <span>
                  Enrolled in a partner CS course?{" "}
                  <a
                    href="#"
                    className="text-[#3525cd] font-medium hover:underline"
                  >
                    Log in via Canvas/LTI
                  </a>
                </span>
              </div>
            </div>

            {/* RIGHT: Visual Section */}
            <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-center justify-center lg:pl-8">
              <div className="w-full max-w-xl flex flex-col items-center">

                {/* Code Editor Card */}
                <div className="w-full relative rounded-2xl bg-white p-4 sm:p-6 shadow-xl">

                  {/* Background Glow */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-[#e2dfff] to-[#e1e0ff] opacity-40 blur-2xl -z-10 rounded-full pointer-events-none" />

                  {/* Daily Streak Badge */}
                  <div className="absolute -top-5 -left-3 sm:-left-6 z-20 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#eaedff] flex items-center justify-center text-[#3525cd]">
                      <Flame size={24} />
                    </div>

                    <div className="pr-2">
                      <div className="text-[11px] text-[#464555]">
                        Daily Streak
                      </div>

                      <div className="font-bold text-base">
                        18 Days Active 🔥
                      </div>
                    </div>
                  </div>

                  {/* Editor Header */}
                  <div className="flex items-center justify-between pb-4 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-600" />

                      <div className="ml-3 px-3 py-1 bg-[#f2f3ff] rounded text-xs font-mono flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#3525cd]" />
                        solution.py
                      </div>
                    </div>

                    <span className="hidden sm:flex text-[11px] text-[#464555] items-center gap-1">
                      <Timer size={14} />
                      O(n) time • O(n) space
                    </span>
                  </div>

                  {/* Code Editor Mock */}
                  <div className="bg-white rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                    <div className="flex gap-5 min-w-[380px]">

                      {/* Line Numbers */}
                      <div className="text-[#c7c4d8] text-right select-none">
                        {Array.from({ length: 9 }, (_, i) => (
                          <div key={i}>{i + 1}</div>
                        ))}
                      </div>

                      {/* Code */}
                      <div className="flex-1">
                        <div>
                          <span className="text-[#3525cd] font-semibold">
                            def
                          </span>{" "}

                          <span className="text-[#4648d4] font-bold">
                            two_sum
                          </span>

                          (nums: list[int], target: int) -&gt; list[int]:
                        </div>

                        <div className="pl-4 text-[#464555]">
                          seen = {"{}"}
                        </div>

                        <div className="pl-4">
                          <span className="text-[#3525cd] font-semibold">
                            for
                          </span>{" "}

                          i, n{" "}

                          <span className="text-[#3525cd] font-semibold">
                            in
                          </span>{" "}

                          enumerate(nums):
                        </div>

                        <div className="pl-8 text-[#464555]">
                          diff = target - n
                        </div>

                        <div className="pl-8">
                          <span className="text-[#3525cd] font-semibold">
                            if
                          </span>{" "}

                          diff{" "}

                          <span className="text-[#3525cd] font-semibold">
                            in
                          </span>{" "}

                          seen:
                        </div>

                        <div className="pl-12">
                          <span className="text-[#3525cd] font-semibold">
                            return
                          </span>{" "}

                          [seen[diff], i]
                        </div>

                        <div className="pl-8 text-[#464555]">
                          seen[n] = i
                        </div>

                        <div className="pl-4 text-[#005338] italic">
                          # Optimal linear runtime passed
                        </div>

                        <div>
                          <span className="text-[#3525cd] font-semibold">
                            return
                          </span>{" "}

                          []
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Console */}
                  <div className="mt-4 pt-2 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#283044] text-white text-xs font-mono shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#6ffbbe] animate-pulse" />
                      $ python3 -m unittest -v
                    </div>

                    <span className="hidden sm:inline-block text-[11px] text-[#464555]">
                      Memory: 14.8 MB
                    </span>
                  </div>

                  {/* All Tests Passed Badge */}
                  <div className="absolute -bottom-6 -right-2 sm:-right-4 z-20 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#6ffbbe] flex items-center justify-center text-[#005338]">
                      <CircleCheck size={24} />
                    </div>

                    <div className="pr-2">
                      <div className="font-bold text-base">
                        All Tests Passed
                      </div>

                      <div className="text-xs font-mono text-[#005338]">
                        14/14 test cases (28ms)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Cards */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2 mt-12">

                  <FeatureCard
                    icon={Terminal}
                    title="450+ Labs"
                    description="LeetCode & interview-grade data structures."
                  />

                  <FeatureCard
                    icon={Gauge}
                    title="Sub-50ms"
                    description="Instant sandboxed test container evaluation."
                  />

                  <FeatureCard
                    icon={BadgeCheck}
                    title="Peer Reviews"
                    description="Learn idiomatic patterns from top solutions."
                  />

                </div>

                {/* Testimonial */}
                <div className="w-full mt-4 p-4 bg-[#f2f3ff] rounded-xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4f46e5] text-white flex items-center justify-center font-bold shrink-0">
                    MK
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm italic leading-6">
                      “CodeLab made rigorous algorithmic prep feel natural.
                      The isolated runtime and zero-fluff IDE helped me crack
                      my L4 technical interviews.”
                    </p>

                    <div className="text-[11px] text-[#464555] mt-1">
                      <strong className="text-[#131b2e]">
                        Maya K.
                      </strong>{" "}
                      • CS Junior @ CMU • Incoming SWE Intern
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white shadow-[0_-1px_6px_rgba(0,0,0,0.02)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#464555]">

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-bold text-[#3525cd]">
              CodeLab
            </span>

            <span>
              © 2025 Education Runtime. Precise, distraction-free environment.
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
    </div>
  );
};

export default LoginPage;
