
import { useEffect, useState } from "react";
import { getAllUsers } from "../services/usersApi";
import UsersTable from "../components/UsersTable";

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

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, role]);

  // Fetch users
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

        setUsers(response.data.users);
        setPagination(response.data.pagination);
      } catch (error) {
        if (ignore) return;

        setUsers([]);
        setError(
          error.response?.data?.message ||
            "Failed to fetch users. Please try again."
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
  }, [currentPage, debouncedSearch, role]);

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    setCurrentPage(page);
  };

  const handleRetry = () => {
    setError("");
    setCurrentPage((prev) => prev);
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Users Management
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          View and manage registered users across PlayGround.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Users */}
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Total Users
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
                {pagination.totalUsers}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--color-primary)]">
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:flex-row">

        {/* Search */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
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
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search users by name or email..."
            className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] py-3 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
          />
        </div>

        {/* Role Filter */}
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setCurrentPage(1);
          }}
          className="min-w-[160px] rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
        >
          <option value="">All Roles</option>
          <option value="student">Students</option>
          <option value="admin">Admins</option>
          <option value="team">Team</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] px-5 py-4">
          <div>
            <h2 className="font-semibold text-[var(--text-primary)]">
              Registered Users
            </h2>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              User accounts and their roles
            </p>
          </div>

          <span className="rounded-full bg-[var(--bg-muted)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
            {pagination.totalUsers} users
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-3 border-[var(--border-default)] border-t-[var(--color-primary)]" />
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              Loading users...
            </p>
          </div>
        ) : error ? (
          <div className="p-6 text-center">
            <p className="text-sm text-[var(--color-danger)]">
              {error}
            </p>

            <button
              onClick={() => setCurrentPage(1)}
              className="mt-3 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--button-primary-text)] transition hover:opacity-90"
            >
              Try Again
            </button>
          </div>
        ) : (
          <UsersTable users={users} />
        )}
      </div>

      {/* Pagination */}
      {!loading && !error && pagination.totalUsers > 0 && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-[var(--text-secondary)]">
            Page{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {currentPage}
            </span>{" "}
            of{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {pagination.totalPages}
            </span>
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              disabled={currentPage >= pagination.totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsersPage;
