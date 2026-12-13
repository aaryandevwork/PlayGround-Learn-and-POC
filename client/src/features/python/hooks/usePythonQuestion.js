
import { useEffect, useState } from "react";
import { getPythonQuestion } from "../api/python.api";

const usePythonQuestion = (questionId, defaultCode) => {
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [code, setCode] = useState(defaultCode);
  const [input, setInput] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchQuestion = async () => {
      if (!questionId) {
        setQuestion(null);
        setError("");
        setCode(defaultCode);
        setInput("10\n20");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        setQuestion(null);

        const data = await getPythonQuestion(questionId);

        if (!data || data.type !== "python") {
          throw new Error("This is not a Python question.");
        }

        if (cancelled) return;

        setQuestion(data);
        setCode(data.starterCode || "");
        setInput(data.examples?.[0]?.input || "");
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Failed to load question."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchQuestion();

    return () => {
      cancelled = true;
    };
  }, [questionId, defaultCode]);

  return {
    question,
    loading,
    error,
    code,
    setCode,
    input,
    setInput,
  };
};

export default usePythonQuestion;
