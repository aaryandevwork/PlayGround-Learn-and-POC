import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation, Link } from "react-router";
import {
  Zap,
  AtSign,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import AuthNavBar from "../components/AuthNavBar";
import RightSideVisualSection from "../components/RightSideVIsualSection";
import AuthFooter from "../components/AuthFooter";
import { useAuth } from "../../hooks/useAuth";
import { loginUser } from "../../state/authSlice";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState("student");

  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error, clearAuthError } = useAuth();

  const from = location.state?.from?.pathname || "/student/questions";

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberDevice: true,
    },
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    clearAuthError();

    const resultAction = await login({
      email: data.email,
      password: data.password,
    });

    if (loginUser.fulfilled.match(resultAction)) {
      const userRole = resultAction.payload?.user?.role;


      if (userRole === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/student/", { replace: true });
      }
    }
  };

  const isFormLoading = loading || isSubmitting;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ff] text-[#131b2e] font-[Inter,sans-serif]">
      {/* Header */}
      <AuthNavBar />

      {/* Main */}
      <main className="flex-1 w-full pt-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-2 min-h-[calc(100vh-8rem)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Login Form */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center max-w-lg mx-auto lg:mx-0 w-full py-4">
              {/* Student / Admin toggle */}
              <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-indigo-100 bg-indigo-50 p-1">
                <button
                  type="button"
                  onClick={() => setAccountType("student")}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                    accountType === "student"
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-slate-500 hover:text-indigo-700"
                  }`}
                >
                  <GraduationCap size={17} />
                  Student
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("admin")}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                    accountType === "admin"
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-slate-500 hover:text-indigo-700"
                  }`}
                >
                  <ShieldCheck size={17} />
                  Admin
                </button>
              </div>

              {/* Live Status */}
              <div className="flex items-center gap-3 mb-4 flex-wrap mt-4">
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
                Sign in to track your streaks, solve algorithmic challenges, and
                execute unit tests in your sandboxed container.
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
                  <span className="text-sm font-medium">GitHub</span>
                </button>

                {/* Google */}
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-white rounded shadow-sm hover:bg-[#f2f3ff] transition active:scale-[0.99]"
                >
                  <span className="font-bold text-lg text-[#4285F4]">G</span>
                  <span className="text-sm font-medium">Google</span>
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

              {/* Server-side Auth Error Alert */}
              {error && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 animate-fadeIn"
                >
                  <AlertCircle
                    size={18}
                    className="shrink-0 mt-0.5 text-red-600"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Login Form with react-hook-form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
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
                      disabled={isFormLoading}
                      placeholder="alex@university.edu or dev@codelab.com"
                      className={`w-full px-4 py-3 pr-11 bg-white rounded shadow-sm text-sm placeholder:text-[#c7c4d8] transition-all focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border border-red-500 focus:ring-red-400"
                          : "border border-transparent focus:ring-[#3525cd]"
                      }`}
                      {...register("email", {
                        required: "Email address is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Please enter a valid email address",
                        },
                      })}
                    />

                    <AtSign
                      size={20}
                      className="absolute right-3 top-3.5 text-[#464555] pointer-events-none"
                    />
                  </div>

                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle size={13} />
                      {errors.email.message}
                    </p>
                  )}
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
                      disabled={isFormLoading}
                      placeholder="••••••••••••"
                      className={`w-full px-4 py-3 pr-12 bg-white rounded shadow-sm text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.password
                          ? "border border-red-500 focus:ring-red-400"
                          : "border border-transparent focus:ring-[#3525cd]"
                      }`}
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 8,
                          message: "Password must be at least 8 characters",
                        },
                      })}
                    />

                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-[#464555] hover:text-[#131b2e] transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle size={13} />
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-[#464555]">
                    <input
                      type="checkbox"
                      disabled={isFormLoading}
                      className="w-4 h-4 accent-[#3525cd] rounded cursor-pointer"
                      {...register("rememberDevice")}
                    />
                    Remember me for 30 days
                  </label>

                  <span className="text-[11px] bg-[#f2f3ff] text-[#464555] px-2 py-1 rounded">
                    SSL 256-bit
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isFormLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-[#3525cd] hover:bg-[#3323cc] disabled:bg-indigo-400 disabled:cursor-not-allowed text-white rounded font-semibold shadow-md transition active:scale-[0.99] group"
                >
                  {isFormLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In to CodeLab
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* Register Link */}
              <div className="mt-7 text-center text-sm text-[#464555]">
                Don't have a student account?
                <Link
                  to="/register"
                  className="font-semibold text-[#3525cd] hover:underline ml-1"
                >
                  Create free student account
                </Link>
              </div>

              {/* Institution Login */}
              <div className="mt-5 p-3 rounded bg-[#f2f3ff] flex items-center gap-2 text-sm text-[#464555]">
                <GraduationCap size={20} className="text-[#3525cd] shrink-0" />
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
            <RightSideVisualSection />
          </div>
        </div>
      </main>

      {/* Footer */}
      <AuthFooter />
    </div>
  );
};

export default LoginPage;
