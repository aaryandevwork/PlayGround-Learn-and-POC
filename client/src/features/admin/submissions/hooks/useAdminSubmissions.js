import { useEffect, useState } from "react";
import {
  deleteAdminSubmissions,
  getAdminSubmissions,
} from "../services/submissionApi.js";

const PAGE_LIMIT = 10;

const useAdminSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCode, setSelectedCode] = useState(null);
  const [codeCopied, setCodeCopied] = useState(false);
  const [clipboardError, setClipboardError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [verdictFilter, setVerdictFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    accepted: 0,
    failed: 0,
    acceptanceRate: 0,
  });

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    let cancelled = false;

    const fetchSubmissions = async () => {
      setLoading(true);
      setError("");

      try {
        const params = {
          page,
          limit: PAGE_LIMIT,
          search: debouncedSearchTerm,
          language: languageFilter,
          verdict: verdictFilter,
          dateFilter,
          newestFirst,
        };

        const response = await getAdminSubmissions(params);
        if (!response.success) {
          throw new Error(response.message || "Failed to load submissions.");
        }

        if (cancelled) return;

        setSubmissions(response.data || []);
        setStats(
          response.stats || {
            total: 0,
            accepted: 0,
            failed: 0,
            acceptanceRate: 0,
          },
        );
        setPagination(
          response.pagination || {
            page,
            totalPages: 1,
            total: 0,
          },
        );
        setSelectedIds([]);
      } catch (requestError) {
        if (cancelled) return;

        setError(
          requestError.response?.data?.message ||
            requestError.message ||
            "Failed to load submissions.",
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchSubmissions();

    return () => {
      cancelled = true;
    };
  }, [
    dateFilter,
    debouncedSearchTerm,
    languageFilter,
    newestFirst,
    page,
    retryCount,
    verdictFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setDebouncedSearchTerm("");
    setLanguageFilter("all");
    setVerdictFilter("all");
    setDateFilter("all");
    setNewestFirst(true);
    setPage(1);
  };

  const changeSearchTerm = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  const changeLanguageFilter = (value) => {
    setLanguageFilter(value);
    setPage(1);
  };

  const changeVerdictFilter = (value) => {
    setVerdictFilter(value);
    setPage(1);
  };

  const changeDateFilter = (value) => {
    setDateFilter(value);
    setPage(1);
  };

  const toggleSortOrder = () => {
    setNewestFirst((current) => !current);
    setPage(1);
  };

  const toggleSelectSubmission = (id) => {
    setDeleteError("");
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    setDeleteError("");
    if (
      submissions.length > 0 &&
      submissions.every((item) => selectedIds.includes(item._id))
    ) {
      setSelectedIds([]);
    } else {
      setSelectedIds(submissions.map((item) => item._id));
    }
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0 || deleting) return;

    try {
      setDeleting(true);
      setDeleteError("");

      const response = await deleteAdminSubmissions(selectedIds);
      if (!response.success) {
        throw new Error(response.message || "Failed to delete submissions.");
      }

      setSelectedIds([]);
      setRetryCount((count) => count + 1);
    } catch (requestError) {
      setDeleteError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Failed to delete selected submissions.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const openCode = (submission) => {
    setSelectedCode(submission);
    setCodeCopied(false);
    setClipboardError("");
  };

  const closeCode = () => {
    setSelectedCode(null);
    setCodeCopied(false);
    setClipboardError("");
  };

  const copySelectedCode = async () => {
    if (!selectedCode) return;

    try {
      if (typeof navigator.clipboard?.writeText !== "function") {
        throw new Error("Clipboard access is unavailable.");
      }

      await navigator.clipboard.writeText(selectedCode.code || "");
      setCodeCopied(true);
      setClipboardError("");
    } catch {
      setCodeCopied(false);
      setClipboardError(
        "Could not copy code. Check clipboard permissions and try again.",
      );
    }
  };

  const paginationItems = [];
  const firstVisiblePage = Math.max(
    1,
    Math.min(page - 1, pagination.totalPages - 2),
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

  const allSelected =
    submissions.length > 0 &&
    submissions.every((item) => selectedIds.includes(item._id));

  return {
    submissions,
    pagination,
    page,
    loading,
    error,
    selectedCode,
    stats,
    searchTerm,
    languageFilter,
    verdictFilter,
    dateFilter,
    newestFirst,
    codeCopied,
    clipboardError,
    paginationItems,
    selectedIds,
    allSelected,
    deleting,
    deleteError,
    clearFilters,
    changeSearchTerm,
    changeLanguageFilter,
    changeVerdictFilter,
    changeDateFilter,
    toggleSortOrder,
    toggleSelectSubmission,
    toggleSelectAll,
    deleteSelected,
    retry: () => setRetryCount((count) => count + 1),
    goToPage: setPage,
    previousPage: () => setPage((current) => Math.max(1, current - 1)),
    nextPage: () =>
      setPage((current) => Math.min(pagination.totalPages, current + 1)),
    openCode,
    closeCode,
    copySelectedCode,
  };
};

export default useAdminSubmissions;
