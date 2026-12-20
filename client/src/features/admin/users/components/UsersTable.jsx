import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";

const UsersTable = ({
  users = [],
  totalUsers,
  totalPages,
  page,
  paginationItems,
  loading,
  error,
  retry,
  goToPage,
  onAddUser,
  onEditUser,
  onDeleteUser,
}) => {
  const formattedUsers = users.map((user) => ({
    ...user,
    joinedAt: user.createdAt
      ? new Date(user.createdAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—",
  }));

  const getRoleStyle = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-500/10 text-purple-500";
      case "team":
        return "bg-blue-500/10 text-blue-500";
      default:
        return "bg-emerald-500/10 text-emerald-500";
    }
  };

  return (
    <div className="overflow-hidden rounded-md bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] px-4 py-4 sm:px-5">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)]">
            Registered Users
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            User accounts and their roles
          </p>
        </div>

        <button
          type="button"
          onClick={onAddUser}
          className="inline-flex items-center gap-2 rounded bg-[var(--color-primary)] px-3 py-2 text-sm font-semibold text-[var(--button-primary-text)] shadow-[var(--shadow-card)] transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          Add User
        </button>
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-[var(--text-secondary)]">
          Loading users...
        </p>
      ) : error ? (
        <div className="p-6 text-center">
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-3 rounded bg-[var(--bg-muted)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
          >
            Retry
          </button>
        </div>
      ) : users.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <h3 className="font-semibold text-[var(--text-primary)]">
            No users found
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try changing your search or role filter.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
              <thead className="bg-[var(--bg-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                <tr>
                  <th className="px-4 py-3 font-semibold sm:px-5">User</th>
                  <th className="px-4 py-3 font-semibold sm:px-5">Email</th>
                  <th className="px-4 py-3 font-semibold sm:px-5">Student ID</th>
                  <th className="px-4 py-3 font-semibold sm:px-5">
                    Academic Section
                  </th>
                  <th className="px-4 py-3 font-semibold sm:px-5">Role</th>
                  <th className="px-4 py-3 font-semibold sm:px-5">Joined</th>
                  <th className="px-4 py-3 text-right font-semibold sm:px-5">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--border-default)] text-[var(--text-primary)]">
                {formattedUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="group transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 sm:px-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg-muted)] text-sm font-semibold text-[var(--color-primary)]">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {user.name || "Unnamed user"}
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[var(--text-secondary)] sm:px-5">
                      {user.email}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[var(--text-secondary)] sm:px-5">
                      {user.studentId || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[var(--text-secondary)] sm:px-5">
                      {user.academicSection || "—"}
                    </td>
                    <td className="px-4 py-3.5 sm:px-5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${getRoleStyle(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[var(--text-secondary)] sm:px-5">
                      {user.joinedAt}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 sm:px-5">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onEditUser(user)}
                          aria-label={`Edit ${user.name || "user"}`}
                          title="Edit user"
                          className="flex h-8 w-8 items-center justify-center rounded text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                        >
                          <Pencil aria-hidden="true" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteUser(user)}
                          aria-label={`Delete ${user.name || "user"}`}
                          title="Delete user"
                          className="flex h-8 w-8 items-center justify-center rounded text-[var(--text-secondary)] transition hover:bg-[var(--bg-danger-subtle)] hover:text-[var(--color-danger)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                        >
                          <Trash2 aria-hidden="true" className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalUsers > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border-default)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-secondary)] sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span>Rows per page:</span>
                <select
                  aria-label="Rows per page"
                  value="10"
                  disabled
                  className="rounded bg-[var(--bg-muted)] px-2 py-1 text-xs text-[var(--text-secondary)] outline-none disabled:cursor-default disabled:opacity-100"
                >
                  <option value="10">10</option>
                </select>
                <span className="text-[var(--border-strong)]">|</span>
                <span>
                  Showing {(page - 1) * 10 + 1}–
                  {Math.min(page * 10, totalUsers)} of {totalUsers} users
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => goToPage(page - 1)}
                  aria-label="Previous page"
                  className="flex h-8 w-8 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>

                {paginationItems.map((item) =>
                  typeof item === "number" ? (
                    <button
                      key={item}
                      type="button"
                      disabled={page === item}
                      onClick={() => goToPage(item)}
                      aria-label={`Page ${item}`}
                      aria-current={page === item ? "page" : undefined}
                      className={`flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${
                        page === item
                          ? "bg-[var(--color-primary)] font-semibold text-[var(--button-primary-text)] shadow-[var(--shadow-card)]"
                          : "bg-[var(--bg-muted)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                      }`}
                    >
                      {item}
                    </button>
                  ) : (
                    <span
                      key={item}
                      aria-hidden="true"
                      className="px-1 text-[var(--text-muted)]"
                    >
                      ...
                    </span>
                  ),
                )}

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => goToPage(page + 1)}
                  aria-label="Next page"
                  className="flex h-8 w-8 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UsersTable;
