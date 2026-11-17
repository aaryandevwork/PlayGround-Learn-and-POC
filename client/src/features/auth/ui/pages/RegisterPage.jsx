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

const inputBaseClass =
  "w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-4";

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
  const strengthColors = [
    "bg-slate-200",
    "bg-red-400",
    "bg-amber-400",
    "bg-lime-500",
    "bg-emerald-500",
  ];

  const onSubmit = async (data) => {
    setServerError("");
    setSuccessMessage("");

    // Only sending name, email, password, and confirmPassword to the backend
    const resultAction = await registerAuth({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    if (registerUser.fulfilled.match(resultAction)) {
      setSuccessMessage("Account created successfully! Redirecting to sign in...");
      setTimeout(() => {
        navigate("/", {
          state: { registeredEmail: data.email },
        });
      }, 1500);
    } else {
      setServerError(
        resultAction.payload || "Registration failed. Please try again."
      );
    }
  };

  const isFormLoading = loading || isSubmitting;

  return (
    <div className="min-h-screen bg-[#faf8ff] font-sans text-slate-900">
      {/* Header */}
      <AuthNavBar />

      <main className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 overflow-hidden px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-10">
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-72 h-96 w-96 rounded-full bg-violet-200/25 blur-3xl" />

        {/* Registration form */}
        <section className="relative z-10 space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-indigo-800">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-700" />
            </span>
            🎓 Student coding & assessment platform
          </div>

          {/* Create your account */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Create your account
            </h1>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Join your learning workspace to practice programming, solve SQL
              challenges, run test cases, and track your progress.
            </p>
          </div>

          {/* Account type selector */}
          <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/80 p-1">
            <div className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm">
              <GraduationCap size={17} />
              Student Account
              <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-indigo-700">
                Student
              </span>
            </div>
            <div
              title="Admin accounts are created by an authorized administrator."
              className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-900"
            >
              <ShieldCheck size={16} />
              Admin Account
              <LockKeyhole size={13} />
            </div>
          </div>

          {/* Social login buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled
              title="Github sign-in will be available later"
              className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-400"
            >
              <Code2 size={17} />
              Continue with Github
            </button>
            <button
              type="button"
              disabled
              title="Google sign-in will be available later"
              className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-400"
            >
              <span className="text-base font-bold text-slate-400">G</span>
              Continue with Google
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="h-px w-full bg-slate-200" />
            <span className="absolute bg-[#faf8ff] px-4 text-[10px] font-semibold tracking-[0.18em] text-slate-400">
              OR REGISTER WITH EMAIL
            </span>
          </div>

          {/* Server Error Alert */}
          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
              <p className="font-medium">{serverError}</p>
            </div>
          )}

          {/* Success Message Alert */}
          {successMessage && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
            >
              <Check size={18} className="shrink-0 mt-0.5 text-emerald-600" />
              <p className="font-medium">{successMessage}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
            noValidate
          >
            {/* 1. Full Name */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                Full Legal or Campus Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <UserRound
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  autoComplete="name"
                  disabled={isFormLoading}
                  placeholder="Ada Lovelace"
                  className={`${inputBaseClass} ${errors.name
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  {...registerField("name", {
                    required: "Full name is required",
                    minLength: {
                      value: 3,
                      message: "Name must be at least 3 characters",
                    },
                    maxLength: {
                      value: 50,
                      message: "Name must not exceed 50 characters",
                    },
                  })}
                />
              </div>
              {errors.name && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={13} />
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* 2. Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                College / University Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  autoComplete="email"
                  disabled={isFormLoading}
                  placeholder="you@college.edu"
                  className={`${inputBaseClass} ${errors.email
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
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
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={13} />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* 3. Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  disabled={isFormLoading}
                  placeholder="Create a strong password (min. 8 chars)"
                  className={`${inputBaseClass} pr-11 ${errors.password
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  {...registerField("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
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
                        ? strengthColors[passwordStrength]
                        : "bg-slate-200"
                        }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>
                    {watchedPassword
                      ? strengthLabels[passwordStrength]
                      : "Minimum 8 characters"}
                  </span>
                  <span>{watchedPassword.length} characters</span>
                </div>
              </div>

              {errors.password && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={13} />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* 4. Confirm Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <ShieldCheck
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  disabled={isFormLoading}
                  placeholder="Enter your password again"
                  className={`${inputBaseClass} pr-11 ${errors.confirmPassword
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  {...registerField("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watchedPassword || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {watchedConfirmPassword && !errors.confirmPassword && (
                <p
                  className={`flex items-center gap-1 text-xs ${passwordMatch ? "text-emerald-600" : "text-red-500"
                    }`}
                >
                  {passwordMatch ? <Check size={13} /> : <span>•</span>}
                  {passwordMatch ? "Passwords match" : "Passwords do not match"}
                </p>
              )}

              {errors.confirmPassword && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={13} />
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* 5. Student Roll / ID Number & Class / Academic Section (UI preserved, optional for now) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-800">
                  Student Roll / ID Number
                </label>
                <div className="relative">
                  <BadgeCheck
                    size={17}
                    strokeWidth={1.8}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    disabled={isFormLoading}
                    placeholder="e.g. CS-2025-0842"
                    className={`${inputBaseClass} border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100`}
                    {...registerField("studentId")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-800">
                  Class / Academic Section
                </label>
                <div className="relative">
                  <select
                    disabled={isFormLoading}
                    className={`${inputBaseClass} appearance-none pr-9 border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-100`}
                    {...registerField("academicSection")}
                  >
                    <option value="">Select class / section</option>
                    {classOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Terms & Conditions Checkbox */}
            <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-slate-600">
              <input
                type="checkbox"
                disabled={isFormLoading}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-indigo-700"
                {...registerField("acceptedTerms")}
              />
              <span>
                I agree to the{" "}
                <a href="#terms" className="font-semibold text-indigo-700 hover:underline">
                  Terms of Service
                </a>
                , Honor Code, and Academic Integrity Guidelines.
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isFormLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:bg-indigo-400 disabled:cursor-not-allowed active:scale-[0.99]"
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

            <p className="pt-1 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link to="/" className="font-semibold text-indigo-700 hover:underline">
                Sign in
              </Link>
            </p>
          </form>

          <div className="flex items-center justify-between gap-3 px-1 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <GraduationCap size={14} />
              Enrolled through your institution?
            </span>
            <span className="font-medium text-indigo-700">Contact your admin</span>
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
