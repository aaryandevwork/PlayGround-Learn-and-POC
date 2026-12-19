import { useState } from "react";
import { AlertCircle, ArrowRight, AtSign, Eye, EyeOff, Loader2 } from "lucide-react";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const LoginForm = ({ register, handleSubmit, errors, onSubmit, error, isFormLoading }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {/* Server-side Auth Error Alert */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-sm text-[var(--color-danger)]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Email */}
        <div>
          <label
            htmlFor="studentEmail"
            className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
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
              className={`w-full rounded border bg-[var(--input-bg)] px-4 py-3 pr-11 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:ring-2 disabled:opacity-60 ${
                errors.email
                  ? "border-[var(--color-danger)] focus:ring-[var(--color-danger)]"
                  : "border-[var(--input-border)] focus:border-[var(--color-primary)] focus:ring-[var(--focus-ring)]"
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
              className="pointer-events-none absolute right-3 top-3.5 text-[var(--text-secondary)]"
            />
          </div>

          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="studentPassword"
              className="text-sm font-semibold text-[var(--text-primary)]"
            >
              Password
            </label>

            <a
              href="#"
              className="text-sm text-[var(--color-primary)] hover:underline"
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
              className={`w-full rounded border bg-[var(--input-bg)] px-4 py-3 pr-12 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:ring-2 disabled:opacity-60 ${
                errors.password
                  ? "border-[var(--color-danger)] focus:ring-[var(--color-danger)]"
                  : "border-[var(--input-border)] focus:border-[var(--color-primary)] focus:ring-[var(--focus-ring)]"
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
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-3.5 cursor-pointer text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {errors.password && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[var(--color-danger)]">
              <AlertCircle size={13} />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--text-secondary)]">
            <input
              type="checkbox"
              disabled={isFormLoading}
              className="h-4 w-4 cursor-pointer rounded accent-[var(--color-primary)]"
              {...register("rememberDevice")}
            />
            Remember me for 30 days
          </label>

          <span className="rounded bg-[var(--bg-muted)] px-2 py-1 text-[11px] text-[var(--text-secondary)]">
            SSL 256-bit
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isFormLoading}
          className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-[var(--color-primary)] px-6 py-3 font-semibold text-[var(--button-primary-text)] shadow-md transition hover:bg-[var(--color-primary-hover)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFormLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign In to {APP_CONFIG.name}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>
    </>
  );
};

export default LoginForm;
