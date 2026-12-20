import {
  BadgeCheck,
  BookOpen,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useSelector } from "react-redux";

const StudentProfilePage = () => {
  const { user } =
    useSelector((state) => state.auth);

  const profileDetails = [
    { label: "Full name", value: user?.name, icon: UserRound },
    { label: "Email address", value: user?.email, icon: Mail },
    { label: "Student ID", value: user?.studentId, icon: BadgeCheck },
    {
      label: "Class / Academic section",
      value: user?.academicSection,
      icon: BookOpen,
    },
    { label: "Account role", value: user?.role, icon: ShieldCheck },
  ];

  const initials = user?.name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
          Account
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Your profile
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
          Review the personal and academic information associated with your
          PlayGround account.
        </p>
      </header>

      <section
        aria-label="Student profile details"
        className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
      >
        <div className="flex flex-col gap-5 border-b border-[var(--border-default)] bg-[var(--bg-muted)]/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-xl font-bold text-[var(--button-primary-text)] shadow-[var(--shadow-card)]">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
              Student account
            </p>
            <h2 className="mt-1 truncate text-xl font-semibold sm:text-2xl">
              {user?.name || "Your account"}
            </h2>
            <p className="mt-1 break-all text-sm text-[var(--text-secondary)]">
              {user?.email || "Email not provided"}
            </p>
          </div>

          {user?.role && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
              <ShieldCheck
                aria-hidden="true"
                className="h-4 w-4 text-[var(--color-primary)]"
              />
              {user.role}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-5">
            <h3 className="text-base font-semibold">Profile information</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Details currently saved for your account.
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            {profileDetails.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 transition-colors hover:bg-[var(--bg-hover)]"
              >
                <dt className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--color-primary)]"
                  />
                  {label}
                </dt>
                <dd className="mt-3 break-words text-sm font-semibold text-[var(--text-primary)]">
                  {value || "Not provided"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
};

export default StudentProfilePage;
