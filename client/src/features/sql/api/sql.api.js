import { axiosInstance } from "../../../config/axiosInstance";

/**
 * Fetch a single SQL question by ID.
 */
export const getSqlQuestionById = async (questionId) => {
  const response = await axiosInstance.get(`/questions/${questionId}`);
  return response.data;
};

/**
 * Fetch the database schema (tables & columns) for a SQL question.
 */
export const getSqlQuestionSchema = async (questionId) => {
  const response = await axiosInstance.get(`/code/sql/${questionId}/schema`);
  return response.data;
};

/**
 * Execute a SQL query against a question's sandbox database.
 */
export const runSqlQuery = async ({ questionId, query }) => {
  const response = await axiosInstance.post("/code/sql/run", {
    questionId,
    query,
  });
  return response.data;
};

/**
 * Submit a SQL query for evaluation against question test cases.
 */
export const submitSqlSolution = async ({ questionId, query }) => {
  const response = await axiosInstance.post("/code/sql/submit", {
    questionId,
    query,
  });
  return response.data;
};

/**
 * Execute a free-form SQL query in the standalone SQL playground.
 */
export const executePlaygroundSql = async (query) => {
  const response = await axiosInstance.post("/code/sql", { query });
  return response.data;
};
