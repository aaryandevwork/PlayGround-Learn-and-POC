import { useEffect, useState } from "react";
import {
  changeUserPassword,
  deleteUser,
  getAllUsers,
  updateUser,
} from "../services/usersApi";
import UsersTable from "../components/UsersTable";
import UserActionPanel from "../components/UserActionPanel";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [role, setRole] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalUsers: 0,
    totalPages: 0,
    pageSize: 10,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [activePanel, setActivePanel] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false;

    const fetchUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getAllUsers({
          page: currentPage,
          limit: 10,
          search: debouncedSearch,
          role,
        });

        if (ignore) return;

        if (currentPage > Math.max(1, response.data.pagination.totalPages)) {
          setCurrentPage(Math.max(1, response.data.pagination.totalPages));
          return;
        }

        setUsers(response.data.users);
        setPagination(response.data.pagination);
      } catch (requestError) {
        if (ignore) return;

        setUsers([]);
        setError(
          requestError.response?.data?.message ||
            "Failed to fetch users. Please try again.",
        );
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, [currentPage, debouncedSearch, retryCount, role]);

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    setCurrentPage(page);
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setRole("");
    setCurrentPage(1);
  };

  const handleUpdateUser = async (userId, userData) => {
    await updateUser(userId, userData);
    setRetryCount((count) => count + 1);
  };

  const handleChangeUserPassword = (userId, password) =>
    changeUserPassword(userId, password);

  const handleDeleteUser = async (userId) => {
    await deleteUser(userId);

    if (users.length === 1 && currentPage > 1) {
      setCurrentPage((page) => page - 1);
    } else {
      setRetryCount((count) => count + 1);
    }
  };

  const paginationItems = [];
  const firstVisiblePage = Math.max(
    1,
    Math.min(currentPage - 1, pagination.totalPages - 2),
  );
  const visiblePageNumbers = Array.from(
    { length: Math.min(3, pagination.totalPages) },
    (_, index) => firstVisiblePage + index,
  );
  const lastVisiblePage =
    visiblePageNumbers[visiblePageNumbers.length - 1] || 0;

  if (firstVisiblePage > 1) {
    paginationItems.push(1);
    if (firstVisiblePage > 2) {
      paginationItems.push("start-ellipsis");
    }
  }

  paginationItems.push(...visiblePageNumbers);

  if (lastVisiblePage < pagination.totalPages - 1) {
    paginationItems.push("end-ellipsis");
  }
  if (lastVisiblePage < pagination.totalPages) {
    paginationItems.push(pagination.totalPages);
  }

  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <section className="space-y-5">
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
                Users
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                View and manage registered users across PlayGround.
              </p>
            </div>

            <div className="rounded bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--color-primary)]">
              Admin Monitor
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Total Users
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
                {pagination.totalUsers}
              </h2>
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Registered accounts
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2 rounded-md bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)] sm:p-4">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded bg-[var(--bg-muted)] px-3 py-2 transition focus-within:bg-[var(--bg-surface)] focus-within:ring-2 focus-within:ring-[var(--focus-ring)]">
              <svg
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, email, student ID, or section..."
                aria-label="Search users"
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
              />
            </label>

            <label className="relative min-w-[150px]">
              <span className="sr-only">Filter by role</span>
              <select
                value={role}
                onChange={(event) => {
                  setRole(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full cursor-pointer appearance-none rounded bg-[var(--bg-muted)] py-2 pl-3 pr-9 text-sm text-[var(--text-primary)] outline-none transition hover:bg-[var(--bg-hover)] focus:ring-2 focus:ring-[var(--focus-ring)]"
              >
                <option value="">All Roles</option>
                <option value="student">Students</option>
                <option value="admin">Admins</option>
                <option value="team">Team</option>
              </select>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-2">
              <span>Active Filters:</span>
              <span className="rounded bg-[var(--bg-muted)] px-2 py-0.5">
                Role:{" "}
                {role
                  ? role.charAt(0).toUpperCase() + role.slice(1)
                  : "All"}
              </span>
              {debouncedSearch && (
                <span className="rounded bg-[var(--bg-muted)] px-2 py-0.5">
                  Search: {debouncedSearch}
                </span>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="ml-1 text-[var(--color-primary)] hover:underline"
              >
                Clear all
              </button>
            </div>
            <span>
              Showing {users.length} of {pagination.totalUsers} matching users
            </span>
          </div>
        </div>

        <UsersTable
          users={users}
          totalUsers={pagination.totalUsers}
          totalPages={pagination.totalPages}
          page={currentPage}
          paginationItems={paginationItems}
          loading={loading}
          error={error}
          retry={() => setRetryCount((count) => count + 1)}
          goToPage={handlePageChange}
          onAddUser={() => setActivePanel({ mode: "add", user: null })}
          onEditUser={(user) =>
            setActivePanel({ mode: "edit", user })
          }
          onDeleteUser={(user) =>
            setActivePanel({ mode: "delete", user })
          }
        />
      </section>

      {activePanel && (
        <UserActionPanel
          key={`${activePanel.mode}-${activePanel.user?._id || "new"}`}
          mode={activePanel.mode}
          user={activePanel.user}
          onClose={() => setActivePanel(null)}
          onSave={(userData) =>
            handleUpdateUser(activePanel.user._id, userData)
          }
          onChangePassword={(password) =>
            handleChangeUserPassword(activePanel.user._id, password)
          }
          onDelete={() => handleDeleteUser(activePanel.user._id)}
        />
      )}
    </main>
  );
};

export default AdminUsersPage;
