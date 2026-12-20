import { useState } from "react";
import { CircleAlert, UserRound, X } from "lucide-react";

const UserActionPanel = ({
  mode,
  user,
  onClose,
  onSave,
  onChangePassword,
  onDelete,
}) => {
  const isDelete = mode === "delete";
  const isEdit = mode === "edit";
  const title = isDelete
    ? "Delete user"
    : isEdit
      ? "Edit user"
      : "Add user";
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    studentId: user?.studentId || "",
    academicSection: user?.academicSection || "",
    role: user?.role || "student",
  });
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [passwordData, setPasswordData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const handleSave = async (event) => {
    event.preventDefault();
    if (!isEdit || saving) return;

    setSaving(true);
    setActionError("");

    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          error.message ||
          "Failed to update user. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!isDelete || saving) return;

    setSaving(true);
    setActionError("");

    try {
      await onDelete();
      onClose();
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete user. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();
    if (!isEdit || passwordSaving) return;

    if (passwordData.password !== passwordData.confirmPassword) {
      setPasswordSuccess("");
      setPasswordError("Passwords do not match.");
      return;
    }

    setPasswordSaving(true);
    setPasswordError("");
    setPasswordSuccess("");

    try {
      await onChangePassword(passwordData.password);
      setPasswordData({ password: "", confirmPassword: "" });
      setPasswordSuccess(
        "Password changed. The user must use it the next time they sign in.",
      );
    } catch (error) {
      setPasswordError(
        error.response?.data?.message ||
          error.message ||
          "Failed to change password. Please try again.",
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handlePasswordFieldChange = (event) => {
    const { name, value } = event.target;
    setPasswordData((current) => ({ ...current, [name]: value }));
    setPasswordError("");
    setPasswordSuccess("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--bg-overlay)] backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-user-panel-title"
        className="flex h-full w-full max-w-xl flex-col bg-[var(--bg-app)] shadow-[var(--shadow-dropdown)]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--color-primary)]">
              {isDelete ? (
                <CircleAlert aria-hidden="true" className="h-5 w-5" />
              ) : (
                <UserRound aria-hidden="true" className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="admin-user-panel-title"
                className="font-semibold text-[var(--text-primary)]"
              >
                {title}
              </h2>
              <p className="truncate text-sm text-[var(--text-secondary)]">
                {user?.name || "Create a user account"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close user panel"
            className="flex h-9 w-9 items-center justify-center rounded text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {isDelete ? (
            <div className="rounded-md border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4">
              <h3 className="font-semibold text-[var(--color-danger)]">
                Confirm account deletion
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                This will remove{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {user?.name || "this user"}
                </span>{" "}
                ({user?.email || "no email"}). This action cannot be undone.
              </p>
            </div>
          ) : (
            <form
              id="user-edit-form"
              onSubmit={handleSave}
              className="space-y-4 rounded-md bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]"
            >
              <div>
                <label
                  htmlFor="user-name"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Full name
                </label>
                <input
                  id="user-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleFieldChange}
                  minLength={3}
                  maxLength={50}
                  required
                  placeholder="Enter full name"
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="user-email"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Email address
                </label>
                <input
                  id="user-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                  required
                  placeholder="name@example.com"
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="user-student-id"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Student ID
                </label>
                <input
                  id="user-student-id"
                  name="studentId"
                  type="text"
                  value={formData.studentId}
                  onChange={handleFieldChange}
                  maxLength={50}
                  required
                  placeholder="Enter student ID"
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="user-academic-section"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Class / Academic section
                </label>
                <input
                  id="user-academic-section"
                  name="academicSection"
                  type="text"
                  value={formData.academicSection}
                  onChange={handleFieldChange}
                  maxLength={100}
                  required
                  placeholder="Enter class or academic section"
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="user-role"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Role
                </label>
                <select
                  id="user-role"
                  name="role"
                  value={formData.role}
                  onChange={handleFieldChange}
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                >
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                  <option value="team">Team</option>
                </select>
              </div>
            </form>
          )}

          {isEdit && (
            <form
              id="user-password-form"
              onSubmit={handlePasswordChange}
              className="space-y-4 rounded-md bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]"
            >
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Change password
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Set a new password for this user. Passwords are never shown
                  in the admin panel.
                </p>
              </div>

              <div>
                <label
                  htmlFor="user-new-password"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  New password
                </label>
                <input
                  id="user-new-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={passwordData.password}
                  onChange={handlePasswordFieldChange}
                  minLength={8}
                  maxLength={72}
                  required
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="user-confirm-password"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Confirm new password
                </label>
                <input
                  id="user-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordFieldChange}
                  minLength={8}
                  maxLength={72}
                  required
                  className="w-full rounded border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]/30"
                />
              </div>

              {passwordError && (
                <p
                  role="alert"
                  className="rounded border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] px-3 py-2 text-sm text-[var(--color-danger)]"
                >
                  {passwordError}
                </p>
              )}
              {passwordSuccess && (
                <p
                  role="status"
                  className="rounded bg-[var(--bg-success-subtle)] px-3 py-2 text-sm text-[var(--color-success)]"
                >
                  {passwordSuccess}
                </p>
              )}

              <button
                type="submit"
                disabled={passwordSaving}
                className="rounded bg-[var(--bg-muted)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {passwordSaving ? "Changing password..." : "Change password"}
              </button>
            </form>
          )}

          {actionError && (
            <p
              role="alert"
              className="rounded border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] px-3 py-2 text-sm text-[var(--color-danger)]"
            >
              {actionError}
            </p>
          )}

          <p className="rounded bg-[var(--bg-muted)] px-3 py-2.5 text-xs text-[var(--text-secondary)]">
            {isDelete
              ? "The user account will be permanently removed."
              : isEdit
                ? "Changes are saved to this user account."
                : "User creation is not connected yet; this form is a preview."}
          </p>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
          <span className="text-xs text-[var(--text-secondary)]">
            {isDelete ? "Delete account" : "User details"}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving || passwordSaving}
              className="rounded bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
            {isDelete ? (
              <button
                type="button"
                onClick={handleDelete}
                disabled={saving}
                className="rounded bg-[var(--color-danger)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Deleting..." : "Delete user"}
              </button>
            ) : (
              <button
                type={isEdit ? "submit" : "button"}
                form={isEdit ? "user-edit-form" : undefined}
                disabled={!isEdit || saving || passwordSaving}
                className="rounded bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Saving..." : isEdit ? "Save changes" : "Create user"}
              </button>
            )}
          </div>
        </footer>
      </aside>
    </div>
  );
};

export default UserActionPanel;
