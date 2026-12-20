import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const strengthLabels = ["Very weak", "Weak", "Good", "Strong", "Strong"];
const strengthBarColors = [
  "bg-[var(--border-default)]",
  "bg-[var(--color-danger)]",
  "bg-[var(--color-warning)]",
  "bg-[var(--color-success)]",
  "bg-[var(--color-success)]",
];

function getPasswordStrength(password = "") {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

const getInputClass = (hasError) =>
  `w-full rounded-lg border bg-[var(--input-bg)] py-2.5 pl-10 pr-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:ring-4 disabled:opacity-60 ${
    hasError
      ? "border-[var(--color-danger)] focus:border-[var(--color-danger)] focus:ring-[var(--bg-danger-subtle)]"
      : "border-[var(--input-border)] focus:border-[var(--color-primary)] focus:ring-[var(--focus-ring)]"
  }`;

const RegisterForm = ({
  registerField,
  handleSubmit,
  watch,
  errors,
  onSubmit,
  serverError,
  successMessage,
  isFormLoading,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const watchedPassword = watch("password", "");
  const watchedConfirmPassword = watch("confirmPassword", "");

  const passwordStrength = useMemo(
    () => getPasswordStrength(watchedPassword),
    [watchedPassword]
  );

  const passwordMatch =
    watchedConfirmPassword.length > 0 &&
    watchedPassword === watchedConfirmPassword;

  return (
    <>
      {/* Server Error Alert */}
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-sm text-[var(--color-danger)]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p className="font-medium">{serverError}</p>
        </div>
      )}

      {/* Success Message Alert */}
      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[var(--color-success)] bg-[var(--bg-success-subtle)] p-4 text-sm text-[var(--color-success)]"
        >
          <Check size={18} className="mt-0.5 shrink-0" />
          <p className="font-medium">{successMessage}</p>
        </div>
      )}

      {/* Form Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6"
        noValidate
      >
        {/* 1. Full Name */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[var(--text-primary)]">
            Full Legal or Campus Name{" "}
            <span className="text-[var(--color-danger)]">*</span>
          </label>
          <div className="relative">
            <UserRound
              size={17}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              autoComplete="name"
              disabled={isFormLoading}
              placeholder="Ada Lovelace"
              className={getInputClass(!!errors.name)}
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
            <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* 2. Email */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[var(--text-primary)]">
            College / University Email{" "}
            <span className="text-[var(--color-danger)]">*</span>
          </label>
          <div className="relative">
            <Mail
              size={17}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="email"
              autoComplete="email"
              disabled={isFormLoading}
              placeholder="you@college.edu"
              className={getInputClass(!!errors.email)}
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
            <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* 3. Password */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[var(--text-primary)]">
            Password <span className="text-[var(--color-danger)]">*</span>
          </label>
          <div className="relative">
            <LockKeyhole
              size={17}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              disabled={isFormLoading}
              placeholder="Create a strong password (min. 8 chars)"
              className={`${getInputClass(!!errors.password)} pr-11`}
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
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {/* Password strength bar */}
          <div className="space-y-1.5 pt-1">
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`h-1 rounded-full transition-colors ${
                    passwordStrength >= level
                      ? strengthBarColors[passwordStrength]
                      : "bg-[var(--border-default)]"
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
              <span>
                {watchedPassword
                  ? strengthLabels[passwordStrength]
                  : "Minimum 8 characters"}
              </span>
              <span>{watchedPassword.length} characters</span>
            </div>
          </div>

          {errors.password && (
            <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* 4. Confirm Password */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[var(--text-primary)]">
            Confirm Password{" "}
            <span className="text-[var(--color-danger)]">*</span>
          </label>
          <div className="relative">
            <ShieldCheck
              size={17}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              disabled={isFormLoading}
              placeholder="Enter your password again"
              className={`${getInputClass(!!errors.confirmPassword)} pr-11`}
              {...registerField("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watchedPassword || "Passwords do not match",
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {watchedConfirmPassword && !errors.confirmPassword && (
            <p
              className={`flex items-center gap-1 text-xs ${
                passwordMatch
                  ? "text-[var(--color-success)]"
                  : "text-[var(--color-danger)]"
              }`}
            >
              {passwordMatch ? <Check size={13} /> : <span>•</span>}
              {passwordMatch ? "Passwords match" : "Passwords do not match"}
            </p>
          )}

          {errors.confirmPassword && (
            <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* 5. Student Roll / ID & Class */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[var(--text-primary)]">
              Student Roll / ID Number{" "}
              <span className="text-[var(--color-danger)]">*</span>
            </label>
            <div className="relative">
              <BadgeCheck
                size={17}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                disabled={isFormLoading}
                placeholder="e.g. CS-2025-0842"
                className={getInputClass(!!errors.studentId)}
                {...registerField("studentId", {
                  required: "Student ID is required",
                  maxLength: {
                    value: 50,
                    message: "Student ID must not exceed 50 characters",
                  },
                })}
              />
            </div>
            {errors.studentId && (
              <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
                <AlertCircle size={13} />
                {errors.studentId.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[var(--text-primary)]">
              Class / Academic Section{" "}
              <span className="text-[var(--color-danger)]">*</span>
            </label>
            <div className="relative">
              <BookOpen
                size={17}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                disabled={isFormLoading}
                placeholder="e.g. Class 10th"
                className={getInputClass(!!errors.academicSection)}
                {...registerField("academicSection", {
                  required: "Academic section is required",
                  maxLength: {
                    value: 100,
                    message: "Academic section must not exceed 100 characters",
                  },
                })}
              />
            </div>
            {errors.academicSection && (
              <p className="flex items-center gap-1 text-xs text-[var(--color-danger)]">
                <AlertCircle size={13} />
                {errors.academicSection.message}
              </p>
            )}
          </div>
        </div>

        {/* Terms & Conditions */}
        <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-[var(--text-secondary)]">
          <input
            type="checkbox"
            disabled={isFormLoading}
            className="mt-1 h-4 w-4 rounded border-[var(--border-default)] accent-[var(--color-primary)]"
            {...registerField("acceptedTerms")}
          />
          <span>
            I agree to the{" "}
            <a
              href="#terms"
              className="font-semibold text-[var(--color-primary)] hover:underline"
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
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-[var(--button-primary-text)] shadow-md transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-4 focus:ring-[var(--focus-ring)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFormLoading ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Creating Account...
            </>
          ) : (
            <>
              Create {APP_CONFIG.name} Account
              <ArrowRight size={17} />
            </>
          )}
        </button>

        <p className="pt-1 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <Link
            to="/"
            className="font-semibold text-[var(--color-primary)] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </>
  );
};

export default RegisterForm;
