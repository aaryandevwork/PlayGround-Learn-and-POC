import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {
  getSqlQuestionById,
  getSqlQuestionSchema,
  runSqlQuery,
  submitSqlSolution,
} from "../api/sql.api";

const DEFAULT_QUERY = "SELECT * FROM employees;";

/**
 * Custom hook managing SQL question loading, schema inspection,
 * query execution, and solution submission state.
 */
const useSqlhook = () => {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");

  // Question states
  const [question, setQuestion] = useState(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState("");

  // SQL editor & execution states
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [executionError, setExecutionError] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  // Left panel tab state
  const [activeTab, setActiveTab] = useState("description");

  // Database schema states
  const [schema, setSchema] = useState([]);
  const [schemaLoading, setSchemaLoading] = useState(false);
  const [schemaError, setSchemaError] = useState("");
  const [schemaFetched, setSchemaFetched] = useState(false);

  // Fetch question whenever questionId changes
  useEffect(() => {
    let cancelled = false;

    const fetchQuestion = async () => {
      if (!questionId) {
        setQuestion(null);
        setQuestionsError("Question ID is missing.");
        setQuestionsLoading(false);
        return;
      }

      try {
        setQuestionsLoading(true);
        setQuestionsError("");
        setQuestion(null);
        setSchema([]);
        setSchemaError("");
        setSchemaFetched(false);
        setRows([]);
        setColumns([]);
        setExecutionError("");
        setSubmissionResult(null);
        setSubmissionError("");

        const response = await getSqlQuestionById(questionId);
        const fetchedQuestion = response.data;

        if (!fetchedQuestion || fetchedQuestion.type !== "sql") {
          throw new Error("This is not a SQL question.");
        }

        if (!cancelled) {
          setQuestion(fetchedQuestion);
          setQuery(fetchedQuestion.starterCode || DEFAULT_QUERY);
        }
      } catch (error) {
        if (!cancelled) {
          setQuestion(null);
          setQuestionsError(
            error.response?.data?.message ||
            error.message ||
            "Failed to load question."
          );
        }
      } finally {
        if (!cancelled) {
          setQuestionsLoading(false);
        }
      }
    };

    fetchQuestion();

    return () => {
      cancelled = true;
    };
  }, [questionId]);

  // Fetch schema lazily when switching to the schema tab
  useEffect(() => {
    let cancelled = false;

    const fetchSchema = async () => {
      if (activeTab !== "schema" || !question?._id || schemaFetched) return;

      try {
        setSchemaLoading(true);
        setSchemaError("");

        const response = await getSqlQuestionSchema(question._id);

        if (!response.success) {
          throw new Error(
            response.message || "Failed to fetch database schema."
          );
        }

        if (!cancelled) {
          setSchema(response.data?.tables || []);
          setSchemaFetched(true);
        }
      } catch (error) {
        if (!cancelled) {
          setSchemaError(
            error.response?.data?.message ||
            error.message ||
            "Failed to load database schema."
          );
        }
      } finally {
        if (!cancelled) {
          setSchemaLoading(false);
        }
      }
    };

    fetchSchema();

    return () => {
      cancelled = true;
    };
  }, [activeTab, question?._id, schemaFetched]);

  const handleQueryChange = (value) => {
    setQuery(value ?? "");
    setRows([]);
    setColumns([]);
    setExecutionError("");
    setSubmissionResult(null);
    setSubmissionError("");
  };

  const runSQL = async () => {
    if (!question) return;

    try {
      setIsRunning(true);
      setExecutionError("");
      setRows([]);
      setColumns([]);
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await runSqlQuery({
        questionId: question._id,
        query,
      });

      if (!response.success) {
        throw new Error(response.message || "SQL execution failed.");
      }

      const data = response.data;
      setRows(data.rows || []);
      setColumns(data.fields?.map((field) => field.name) || []);
    } catch (error) {
      setRows([]);
      setColumns([]);
      setExecutionError(
        error.response?.data?.message ||
        error.message ||
        "Could not execute SQL query."
      );
    } finally {
      setIsRunning(false);
    }
  };

  const submitSQL = async () => {
    if (!question) return;

    try {
      setIsSubmitting(true);
      setSubmissionError("");
      setSubmissionResult(null);

      const response = await submitSqlSolution({
        questionId: question._id,
        query,
      });

      setSubmissionResult(response.data);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
        error.message ||
        "Could not submit SQL solution."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    questionId,
    question,
    questionsLoading,
    questionsError,
    query,
    rows,
    columns,
    executionError,
    isRunning,
    isSubmitting,
    submissionResult,
    submissionError,
    activeTab,
    setActiveTab,
    schema,
    schemaLoading,
    schemaError,
    handleQueryChange,
    runSQL,
    submitSQL,
  };
};

export default useSqlhook;
