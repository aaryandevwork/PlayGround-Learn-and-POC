
import { useEffect, useState } from "react";
import { getQuestions } from "../api/questions.api";

const useQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [type, setType] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getQuestions({
          type,
          page: currentPage,
          limit: 10,
        });

        setQuestions(response.data);
        setTotalPages(response.totalPages);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load questions. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [type, currentPage]);

  return {
    questions,
    loading,
    error,
    type,
    setType,
    currentPage,
    setCurrentPage,
    totalPages,
  };
};

export default useQuestions;
