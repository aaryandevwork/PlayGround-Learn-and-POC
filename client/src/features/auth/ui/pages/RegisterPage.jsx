import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Code2,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  AlertCircle,
  Loader2,
} from "lucide-react";
import RightSideProductPanel from "../components/RightSideProductPanel";
import AuthNavBar from "../components/AuthNavBar";
import AuthFooter from "../components/AuthFooter";
import { useAuth } from "../../hooks/useAuth";
import { registerUser } from "../../state/authSlice";

const classOptions = [
  { value: "cs101_a", label: "CS 101 - Algorithms & Data Structures (Sec A)" },
  { value: "cs101_b", label: "CS 101 - Algorithms & Data Structures (Sec B)" },
  { value: "cs204_01", label: "CS 204 - Operating Systems & Runtimes" },
  { value: "cs330_adv", label: "CS 330 - Advanced Competitive Programming" },
  { value: "independent", label: "Independent Student / Self-Study" },
];

function getPasswordStrength(password = "") {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

// Strength bar colours — these are indicator colours, not theme colours
const strengthBarColors = [
  "bg-slate-200",   // 0 — empty
  "bg-red-400",     // 1 — very weak
  "bg-amber-400",   // 2 — weak
  "bg-lime-500",    // 3 — good
  "bg-emerald-500", // 4 — strong
];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const { register: registerAuth, loading } = useAuth();

  const {
    register: registerField,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      studentId: "",
      academicSection: "",
      acceptedTerms: true,
    },
    mode: "onTouched",
  });

  const watchedPassword = watch("password", "");
  const watchedConfirmPassword = watch("confirmPassword", "");

  const passwordStrength = useMemo(
    () => getPasswordStrength(watchedPassword),
    [watchedPassword]
  );

  const passwordMatch =
    watchedConfirmPassword.length > 0 &&
    watchedPassword === watchedConfirmPassword;

  const strengthLabels = ["Very weak", "Weak", "Good", "Strong", "Strong"];

  const onSubmit = async (data) => {
    setServerError("");
    setSuccessMessage("");

    const resultAction = await registerAuth({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    if (registerUser.fulfilled.match(resultAction)) {
      setSuccessMessage("Account created successfully! Redirecting to sign in...");
      setTimeout(() => {
        navigate("/", { state: { registeredEmail: data.email } });
      }, 1500);
    } else {
      setServerError(
        resultAction.payload || "Registration failed. Please try again."
      );
    }
  };

  const isFormLoading = loading || isSubmitting;

  // Shared input style helper
  const inputStyle = (hasError) => ({
    background: "var(--input-bg)",
    border: `1px solid ${hasError ? "var(--color-danger)" : "var(--input-border)"}`,
    color: "var(--text-primary)",
  });

  // Base input className (layout only — no colour)
  const inputBase =
    "w-full rounded-lg py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:opacity-50 focus:ring-4 disabled:opacity-60";

  return (
    <div
      className="min-h-screen font-sans"
      style={{ background: "var(--bg-app)", color: "var(--text-primary)" }}
    >
      {/* Header */}
      <AuthNavBar />

      <main className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 overflow-hidden px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-10">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-indigo-200/20 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-72 h-96 w-96 rounded-full bg-violet-200/15 blur-3xl" />

        {/* Registration form */}
        <section className="relative z-10 space-y-5 lg:col-span-6">

          {/* Platform badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-wider"
            style={{
              background: "var(--bg-muted)",
              color: "var(--color-primary)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: "var(--color-primary)" }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ background: "var(--color-secondary)" }}
              />
            </span>
            🎓 Student coding &amp; assessment platform
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Create your account
            </h1>
            <p
              className="max-w-xl text-sm leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Join your learning workspace to practice programming, solve SQL
              challenges, run test cases, and track your progress.
            </p>
          </div>

          {/* Account type selector */}
          <div
            className="flex items-center gap-2 rounded-xl p-1"
            style={{
              border: "1px solid var(--border-default)",
              background: "var(--bg-muted)",
            }}
          >
            <div
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold"
              style={{
                background: "var(--bg-surface)",
                color: "var(--color-primary)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <GraduationCap size={17} />
              Student Account
              <span
                className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase"
                style={{
                  background: "var(--bg-muted)",
                  color: "var(--color-primary)",
                }}
              >
                Student
              </span>
            </div>
            <div
              title="Admin accounts are created by an authorized administrator."
              className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              <ShieldCheck size={16} />
              Admin Account
              <LockKeyhole size={13} />
            </div>
          </div>

          {/* Social login buttons (disabled) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled
              title="Github sign-in will be available later"
              className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium"
              style={{
                border: "1px solid var(--border-default)",
                background: "var(--bg-surface)",
                color: "var(--text-muted)",
              }}
            >
              <Code2 size={17} />
              Continue with Github
            </button>
            <button
              type="button"
              disabled
              title="Google sign-in will be available later"
              className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium"
              style={{
                border: "1px solid var(--border-default)",
                background: "var(--bg-surface)",
                color: "var(--text-muted)",
              }}
            >
              <span className="text-base font-bold" style={{ color: "var(--text-muted)" }}>
                G
              </span>
              Continue with Google
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="h-px w-full" style={{ background: "var(--border-default)" }} />
            <span
              className="absolute px-4 text-[10px] font-semibold tracking-[0.18em]"
              style={{
                background: "var(--bg-app)",
                color: "var(--text-muted)",
              }}
            >
              OR REGISTER WITH EMAIL
            </span>
          </div>

          {/* Server Error Alert */}
          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl p-4 text-sm"
              style={{
                border: "1px solid var(--color-danger)",
                background: "color-mix(in srgb, var(--color-danger) 10%, transparent)",
                color: "var(--color-danger)",
              }}
            >
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p className="font-medium">{serverError}</p>
            </div>
          )}

          {/* Success Message Alert */}
          {successMessage && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl p-4 text-sm"
              style={{
                border: "1px solid var(--color-success)",
                background: "color-mix(in srgb, var(--color-success) 10%, transparent)",
                color: "var(--color-success)",
              }}
            >
              <Check size={18} className="shrink-0 mt-0.5" />
              <p className="font-medium">{successMessage}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 rounded-2xl p-5 shadow-sm sm:p-6"
            style={{
              border: "1px solid var(--border-default)",
              background: "var(--bg-surface)",
              boxShadow: "var(--shadow-card)",
            }}
            noValidate
          >
            {/* 1. Full Name */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold">
                Full Legal or Campus Name{" "}
                <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div className="relative">
                <UserRound
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="text"
                  autoComplete="name"
                  disabled={isFormLoading}
                  placeholder="Ada Lovelace"
                  className={`${inputBase} focus:ring-[color:var(--focus-ring)]`}
                  style={inputStyle(!!errors.name)}
                  {...registerField("name", {
                    required: "Full name is required",
                    minLength: { value: 3, message: "Name must be at least 3 characters" },
                    maxLength: { value: 50, message: "Name must not exceed 50 characters" },
                  })}
                />
              </div>
              {errors.name && (
                <p
                  className="text-xs flex items-center gap-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  <AlertCircle size={13} />
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* 2. Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold">
                College / University Email{" "}
                <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="email"
                  autoComplete="email"
                  disabled={isFormLoading}
                  placeholder="you@college.edu"
                  className={`${inputBase} focus:ring-[color:var(--focus-ring)]`}
                  style={inputStyle(!!errors.email)}
                  {...registerField("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p
                  className="text-xs flex items-center gap-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  <AlertCircle size={13} />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* 3. Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold">
                Password{" "}
                <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  disabled={isFormLoading}
                  placeholder="Create a strong password (min. 8 chars)"
                  className={`${inputBase} pr-11 focus:ring-[color:var(--focus-ring)]`}
                  style={inputStyle(!!errors.password)}
                  {...registerField("password", {
                    required: "Password is required",
                    minLength: { value: 8, message: "Password must be at least 8 characters" },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* Password strength meter */}
              <div className="space-y-1.5 pt-1">
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 rounded-full transition-colors ${passwordStrength >= level
                        ? strengthBarColors[passwordStrength]
                        : "bg-slate-200 dark:bg-slate-700"
                        }`}
                    />
                  ))}
                </div>
                <div
                  className="flex justify-between text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span>
                    {watchedPassword
                      ? strengthLabels[passwordStrength]
                      : "Minimum 8 characters"}
                  </span>
                  <span>{watchedPassword.length} characters</span>
                </div>
              </div>

              {errors.password && (
                <p
                  className="text-xs flex items-center gap-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  <AlertCircle size={13} />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* 4. Confirm Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold">
                Confirm Password{" "}
                <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div className="relative">
                <ShieldCheck
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  disabled={isFormLoading}
                  placeholder="Enter your password again"
                  className={`${inputBase} pr-11 focus:ring-[color:var(--focus-ring)]`}
                  style={inputStyle(!!errors.confirmPassword)}
                  {...registerField("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watchedPassword || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {watchedConfirmPassword && !errors.confirmPassword && (
                <p
                  className="flex items-center gap-1 text-xs"
                  style={{
                    color: passwordMatch
                      ? "var(--color-success)"
                      : "var(--color-danger)",
                  }}
                >
                  {passwordMatch ? <Check size={13} /> : <span>•</span>}
                  {passwordMatch ? "Passwords match" : "Passwords do not match"}
                </p>
              )}

              {errors.confirmPassword && (
                <p
                  className="text-xs flex items-center gap-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  <AlertCircle size={13} />
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* 5. Student Roll / ID & Class (UI preserved, optional) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  className="block text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Student Roll / ID Number
                </label>
                <div className="relative">
                  <BadgeCheck
                    size={17}
                    strokeWidth={1.8}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: "var(--text-muted)" }}
                  />
                  <input
                    type="text"
                    disabled={isFormLoading}
                    placeholder="e.g. CS-2025-0842"
                    className={`${inputBase} focus:ring-[color:var(--focus-ring)]`}
                    style={inputStyle(false)}
                    {...registerField("studentId")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  className="block text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Class / Academic Section
                </label>
                <div className="relative">
                  <select
                    disabled={isFormLoading}
                    className={`${inputBase} appearance-none pr-9 focus:ring-[color:var(--focus-ring)]`}
                    style={inputStyle(false)}
                    {...registerField("academicSection")}
                  >
                    <option value="">Select class / section</option>
                    {classOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: "var(--text-muted)" }}
                  />
                </div>
              </div>
            </div>

            {/* Terms & Conditions */}
            <label
              className="flex cursor-pointer items-start gap-2 text-xs leading-5"
              style={{ color: "var(--text-secondary)" }}
            >
              <input
                type="checkbox"
                disabled={isFormLoading}
                className="mt-1 h-4 w-4 rounded"
                style={{
                  borderColor: "var(--border-default)",
                  accentColor: "var(--color-primary)",
                }}
                {...registerField("acceptedTerms")}
              />
              <span>
                I agree to the{" "}
                <a
                  href="#terms"
                  className="font-semibold hover:underline"
                  style={{ color: "var(--color-primary)" }}
                >
                  Terms of Service
                </a>
                , Honor Code, and Academic Integrity Guidelines.
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isFormLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold shadow-md transition focus:outline-none focus:ring-4 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
              style={{
                background: "var(--color-primary)",
                color: "var(--button-primary-text)",
                "--tw-ring-color": "var(--focus-ring)",
              }}
              onMouseEnter={(e) => {
                if (!isFormLoading)
                  e.currentTarget.style.background = "var(--color-primary-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--color-primary)";
              }}
            >
              {isFormLoading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create PlayGround Account
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <p
              className="pt-1 text-center text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Already have an account?{" "}
              <Link
                to="/"
                className="font-semibold hover:underline"
                style={{ color: "var(--color-primary)" }}
              >
                Sign in
              </Link>
            </p>
          </form>

          {/* Institution footer note */}
          <div
            className="flex items-center justify-between gap-3 px-1 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="flex items-center gap-1.5">
              <GraduationCap size={14} />
              Enrolled through your institution?
            </span>
            <span
              className="font-medium"
              style={{ color: "var(--color-primary)" }}
            >
              Contact your admin
            </span>
          </div>
        </section>

        {/* Right-side product preview */}
        <RightSideProductPanel />
      </main>

      {/* Footer */}
      <AuthFooter />
    </div>
  );
}
