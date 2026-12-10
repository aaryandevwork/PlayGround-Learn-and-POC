
import { useEffect, useState } from "react";
import { getQuestions } from "../api/questions.api";

const useQuestions = () => {
  // Questions data
  const [questions, setQuestions] = useState([]);

  // API states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [search, setSearchValue] = useState("");
  const [type, setTypeValue] = useState("");
  const [difficulty, setDifficultyValue] = useState("");
  const [userStatus, setUserStatusValue] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Filter setters: reset page when filters change
  const setSearch = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const setType = (value) => {
    setTypeValue(value);
    setCurrentPage(1);
  };

  const setDifficulty = (value) => {
    setDifficultyValue(value);
    setCurrentPage(1);
  };

  const setUserStatus = (value) => {
    setUserStatusValue(value);
    setCurrentPage(1);
  };

  // Fetch questions
  useEffect(() => {
    let isActive = true;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getQuestions({
          search: debouncedSearch,
          type,
          difficulty,
          userStatus,
          page: currentPage,
          limit: 10,
        });

        if (!isActive) return;

        setQuestions(response.data || []);
        setTotalPages(response.totalPages || 1);
        setTotalQuestions(response.totalQuestions || 0);
      } catch (err) {
        if (!isActive) return;

        setError(
          err.response?.data?.message ||
            "Failed to load questions. Please try again."
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchQuestions();

    return () => {
      isActive = false;
    };
  }, [debouncedSearch, type, difficulty, userStatus, currentPage]);

  // Reset all filters
  const resetFilters = () => {
    setSearchValue("");
    setTypeValue("");
    setDifficultyValue("");
    setUserStatusValue("");
    setCurrentPage(1);
  };

  return {
    questions,
    loading,
    error,

    search,
    setSearch,

    type,
    setType,

    difficulty,
    setDifficulty,

    userStatus,
    setUserStatus,

    currentPage,
    setCurrentPage,

    totalPages,
    totalQuestions,

    resetFilters,
  };
};

export default useQuestions;
