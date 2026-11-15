import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Flame,
  Code2,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  UserRound,
  Users,
  Zap,
} from "lucide-react";
import RightSideProductPanel from "../components/RightSideProductPanel";
import AuthNavBar from "../components/AuthNavBar";

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  studentId: "",
  academicSection: "",
  acceptedTerms: false,
};

const classOptions = [
  { value: "cs101_a", label: "CS 101 - Algorithms & Data Structures (Sec A)" },
  { value: "cs101_b", label: "CS 101 - Algorithms & Data Structures (Sec B)" },
  { value: "cs204_01", label: "CS 204 - Operating Systems & Runtimes" },
  { value: "cs330_adv", label: "CS 330 - Advanced Competitive Programming" },
  { value: "independent", label: "Independent Student / Self-Study" },
];

function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

function Field({ label, icon: Icon, children, hint, required = true }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            strokeWidth={1.8}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}
        {children}
      </div>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const navigate = useNavigate();

  const passwordStrength = useMemo(
    () => getPasswordStrength(form.password),
    [form.password]
  );

  const passwordMatch =
    form.confirmPassword.length > 0 &&
    form.password === form.confirmPassword;

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFormMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (form.password.length < 8) {
      setFormMessage("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setFormMessage("Passwords do not match. Please check them.");
      return;
    }

    if (!form.acceptedTerms) {
      setFormMessage("Please accept the academic integrity guidelines.");
      return;
    }

    // Registration API integration will be added after confirming
    // the exact request body expected by the existing backend.
    setFormMessage("Form validated successfully. API integration is the next step.");
  };

  const strengthLabels = ["Very weak", "Weak", "Good", "Strong", "Strong"];
  const strengthColors = [
    "bg-slate-200",
    "bg-red-400",
    "bg-amber-400",
    "bg-lime-500",
    "bg-emerald-500",
  ];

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

          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Create your account
            </h1>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Join your learning workspace to practice programming, solve SQL
              challenges, run test cases, and track your progress.
            </p>
          </div>

          {/* Account type selector: student registration only */}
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
              className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400"
            >
              <ShieldCheck size={16} />
              Admin Account
              <LockKeyhole size={13} />
            </div>
          </div>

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

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <Field label="Full Legal or Campus Name" icon={UserRound}>
              <input
                className={inputClass}
                name="fullName"
                value={form.fullName}
                onChange={updateField}
                placeholder="Ada Lovelace"
                autoComplete="name"
                required
              />
            </Field>

            <Field
              label="College / University Email"
              icon={Mail}
              hint="Use the email address provided by your college, if available."
            >
              <input
                className={inputClass}
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@college.edu"
                autoComplete="email"
                required
              />
            </Field>

            <Field label="Password" icon={LockKeyhole}>
              <input
                className={`${inputClass} pr-11`}
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Create a strong password"
                autoComplete="new-password"
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </Field>

            <div className="space-y-1.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-1 rounded-full transition-colors ${
                      passwordStrength >= level
                        ? strengthColors[passwordStrength]
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>
                  {form.password
                    ? strengthLabels[passwordStrength]
                    : "Minimum 8 characters"}
                </span>
                <span>{form.password.length} characters</span>
              </div>
            </div>

            <Field label="Confirm Password" icon={ShieldCheck}>
              <input
                className={`${inputClass} pr-11`}
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={updateField}
                placeholder="Enter your password again"
                autoComplete="new-password"
                required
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
            </Field>

            {form.confirmPassword && (
              <p
                className={`-mt-2 flex items-center gap-1 text-xs ${
                  passwordMatch ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {passwordMatch ? <Check size={13} /> : <span>•</span>}
                {passwordMatch ? "Passwords match" : "Passwords do not match"}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Student Roll / ID Number" icon={BadgeCheck}>
                <input
                  className={inputClass}
                  name="studentId"
                  value={form.studentId}
                  onChange={updateField}
                  placeholder="e.g. CS-2025-0842"
                  required
                />
              </Field>

              <Field label="Class / Academic Section">
                <div className="relative">
                  <select
                    className={`${inputClass} appearance-none pr-9`}
                    name="academicSection"
                    value={form.academicSection}
                    onChange={updateField}
                    required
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
              </Field>
            </div>

            <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-slate-600">
              <input
                type="checkbox"
                name="acceptedTerms"
                checked={form.acceptedTerms}
                onChange={updateField}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-indigo-700"
                required
              />
              <span>
                I agree to the{" "}
                <a href="#terms" className="font-semibold text-indigo-700 hover:underline">
                  Terms of Service
                </a>
                , Honor Code, and Academic Integrity Guidelines.
              </span>
            </label>

            {formMessage && (
              <div
                role="status"
                className={`rounded-lg px-3 py-2.5 text-xs leading-5 ${
                  formMessage.startsWith("Form validated")
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {formMessage}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200 active:scale-[0.99]"
            >
              Create PlayGround Account
              <ArrowRight size={17} />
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

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>
            <strong className="text-indigo-700">PlayGround</strong> © 2026 · Student Coding Platform
          </span>
          <div className="flex items-center gap-5">
            <a href="#help" className="hover:text-indigo-700">Help Center</a>
            <a href="#privacy" className="hover:text-indigo-700">Privacy & Terms</a>
            <span className="rounded bg-indigo-50 px-2 py-1 font-mono text-[10px] text-indigo-700">
              MVP
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
