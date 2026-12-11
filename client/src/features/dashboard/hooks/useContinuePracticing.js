
import { useEffect, useState } from "react";
import { getContinuePracticingQuestions } from "../api/dashboard.api";

const useContinuePracticing = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getContinuePracticingQuestions();

        if (!cancelled) {
          setQuestions(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Failed to load challenges"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchQuestions();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    questions,
    loading,
    error,
  };
};

export default useContinuePracticing;
