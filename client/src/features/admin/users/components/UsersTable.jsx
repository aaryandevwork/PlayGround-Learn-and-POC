
import { useMemo } from "react";

const UsersTable = ({ users = [] }) => {
  const formattedUsers = useMemo(() => {
    return users.map((user) => ({
      ...user,
      joinedAt: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "—",
    }));
  }, [users]);

  const getRoleStyle = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";

      case "team":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";

      default:
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    }
  };

  if (!users.length) {
    return (
      <div className="px-6 py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--text-muted)]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        <h3 className="mt-4 font-semibold text-[var(--text-primary)]">
          No users found
        </h3>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Try changing your search or role filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left">

        {/* Header */}
        <thead className="bg-[var(--bg-muted)]">
          <tr>
            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              User
            </th>

            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Email
            </th>

            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Role
            </th>

            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Joined
            </th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-[var(--border-default)]">
          {formattedUsers.map((user) => (
            <tr
              key={user._id}
              className="transition-colors hover:bg-[var(--bg-hover)]"
            >
              {/* User */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-muted)] text-sm font-semibold text-[var(--color-primary)]">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {user.name}
                  </span>
                </div>
              </td>

              {/* Email */}
              <td className="px-5 py-4">
                <span className="text-sm text-[var(--text-secondary)]">
                  {user.email}
                </span>
              </td>

              {/* Role */}
              <td className="px-5 py-4">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium capitalize ${getRoleStyle(user.role)}`}
                >
                  {user.role}
                </span>
              </td>

              {/* Joined */}
              <td className="px-5 py-4">
                <span className="text-sm text-[var(--text-secondary)]">
                  {user.joinedAt}
                </span>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default UsersTable;
