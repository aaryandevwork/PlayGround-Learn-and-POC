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
    <div
      className="min-h-screen flex flex-col font-[Inter,sans-serif]"
      style={{ background: "var(--bg-app)", color: "var(--text-primary)" }}
    >
      {/* Header */}
      <AuthNavBar />

      {/* Main */}
      <main className="flex-1 w-full pt-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-2 min-h-[calc(100vh-8rem)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* LEFT: Login Form */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center max-w-lg mx-auto lg:mx-0 w-full py-4">

              {/* Student / Admin toggle */}
              <div
                className="inline-flex w-fit items-center gap-1 rounded-xl p-1"
                style={{
                  border: "1px solid var(--border-default)",
                  background: "var(--bg-muted)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setAccountType("student")}
                  className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                  style={
                    accountType === "student"
                      ? {
                        background: "var(--bg-surface)",
                        color: "var(--color-primary)",
                        boxShadow: "var(--shadow-card)",
                      }
                      : { color: "var(--text-muted)" }
                  }
                >
                  <GraduationCap size={17} />
                  Student
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("admin")}
                  className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                  style={
                    accountType === "admin"
                      ? {
                        background: "var(--bg-surface)",
                        color: "var(--color-primary)",
                        boxShadow: "var(--shadow-card)",
                      }
                      : { color: "var(--text-muted)" }
                  }
                >
                  <ShieldCheck size={17} />
                  Admin
                </button>
              </div>

              {/* Live Status */}
              <div className="flex items-center gap-3 mb-4 flex-wrap mt-4">
                <span
                  className="inline-flex items-center gap-2 px-2 py-1 rounded text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    background: "var(--bg-muted)",
                    color: "var(--color-primary)",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: "var(--color-primary)" }}
                  />
                  Daily Challenge #142 Live
                </span>

                <span
                  className="text-xs flex items-center gap-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Zap size={14} style={{ color: "var(--color-tertiary)" }} />
                  Python 3.12 • TS 5.4
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Welcome back, developer
              </h1>

              <p
                className="text-sm sm:text-base leading-6 mt-2 mb-7"
                style={{ color: "var(--text-secondary)" }}
              >
                Sign in to track your streaks, solve algorithmic challenges, and
                execute unit tests in your sandboxed container.
              </p>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* GitHub */}
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded shadow-sm transition active:scale-[0.99]"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-primary)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--bg-hover)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--bg-surface)")
                  }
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
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded shadow-sm transition active:scale-[0.99]"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-primary)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--bg-hover)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--bg-surface)")
                  }
                >
                  <span className="font-bold text-lg" style={{ color: "#4285F4" }}>
                    G
                  </span>
                  <span className="text-sm font-medium">Google</span>
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border-default)" }}
                />
                <span
                  className="text-[11px] uppercase tracking-wider whitespace-nowrap"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Or continue with email
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border-default)" }}
                />
              </div>

              {/* Server-side Auth Error Alert */}
              {error && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-xl p-4 text-sm animate-fadeIn"
                  style={{
                    border: "1px solid var(--color-danger)",
                    background: "color-mix(in srgb, var(--color-danger) 10%, transparent)",
                    color: "var(--color-danger)",
                  }}
                >
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Login Form */}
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
                      className="w-full px-4 py-3 pr-11 rounded text-sm transition-all focus:outline-none focus:ring-2 disabled:opacity-60"
                      style={{
                        background: "var(--input-bg)",
                        border: errors.email
                          ? "1px solid var(--color-danger)"
                          : "1px solid var(--input-border)",
                        color: "var(--text-primary)",
                        "--tw-ring-color": errors.email
                          ? "var(--color-danger)"
                          : "var(--focus-ring)",
                      }}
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
                      className="absolute right-3 top-3.5 pointer-events-none"
                      style={{ color: "var(--text-secondary)" }}
                    />
                  </div>

                  {errors.email && (
                    <p
                      className="mt-1.5 text-xs flex items-center gap-1"
                      style={{ color: "var(--color-danger)" }}
                    >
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
                      className="text-sm hover:underline"
                      style={{ color: "var(--color-primary)" }}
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
                      className="w-full px-4 py-3 pr-12 rounded text-sm transition-all focus:outline-none focus:ring-2 disabled:opacity-60"
                      style={{
                        background: "var(--input-bg)",
                        border: errors.password
                          ? "1px solid var(--color-danger)"
                          : "1px solid var(--input-border)",
                        color: "var(--text-primary)",
                      }}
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
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 transition-colors"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  {errors.password && (
                    <p
                      className="mt-1.5 text-xs flex items-center gap-1"
                      style={{ color: "var(--color-danger)" }}
                    >
                      <AlertCircle size={13} />
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label
                    className="flex items-center gap-2 cursor-pointer text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <input
                      type="checkbox"
                      disabled={isFormLoading}
                      className="w-4 h-4 rounded cursor-pointer"
                      style={{ accentColor: "var(--color-primary)" }}
                      {...register("rememberDevice")}
                    />
                    Remember me for 30 days
                  </label>

                  <span
                    className="text-[11px] px-2 py-1 rounded"
                    style={{
                      background: "var(--bg-muted)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    SSL 256-bit
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isFormLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded font-semibold shadow-md transition active:scale-[0.99] group disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--button-primary-text)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isFormLoading)
                      e.currentTarget.style.background =
                        "var(--color-primary-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--color-primary)";
                  }}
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
              <div
                className="mt-7 text-center text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Don't have a student account?
                <Link
                  to="/register"
                  className="font-semibold hover:underline ml-1"
                  style={{ color: "var(--color-primary)" }}
                >
                  Create free student account
                </Link>
              </div>

              {/* Institution Login */}
              <div
                className="mt-5 p-3 rounded flex items-center gap-2 text-sm"
                style={{
                  background: "var(--bg-muted)",
                  color: "var(--text-secondary)",
                }}
              >
                <GraduationCap
                  size={20}
                  className="shrink-0"
                  style={{ color: "var(--color-primary)" }}
                />
                <span>
                  Enrolled in a partner CS course?{" "}
                  <a
                    href="#"
                    className="font-medium hover:underline"
                    style={{ color: "var(--color-primary)" }}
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
