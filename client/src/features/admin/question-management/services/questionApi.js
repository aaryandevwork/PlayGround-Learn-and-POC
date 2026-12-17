import {axiosInstance} from "../../../../config/axiosInstance";

const QUESTION_API = "/questions";

// Get all questions with filters and pagination
export const getQuestions = async (params = {}) => {
  const response = await axiosInstance.get(QUESTION_API, {
    params,
  });

  return response.data;
};

// Get a single question (student-safe details)
export const getQuestionById = async (id) => {
  const response = await axiosInstance.get(`${QUESTION_API}/${id}`);

  return response.data;
};

// Get question details for admin (includes hidden test cases)
export const getAdminQuestionById = async (id) => {
  const response = await axiosInstance.get(
    `${QUESTION_API}/admin/${id}`,
  );

  return response.data;
};

// Create question
export const createQuestion = async (data) => {
  const response = await axiosInstance.post(QUESTION_API, data);

  return response.data;
};

// Update question
export const updateQuestion = async (id, data) => {
  const response = await axiosInstance.patch(
    `${QUESTION_API}/${id}`,
    data,
  );

  return response.data;
};

// Delete question
export const deleteQuestion = async (id) => {
  const response = await axiosInstance.delete(
    `${QUESTION_API}/${id}`,
  );

  return response.data;
};

// Publish / Unpublish question
export const updateQuestionPublishStatus = async (id, isPublished) => {
  const response = await axiosInstance.patch(
    `${QUESTION_API}/${id}/publish-status`,
    { isPublished },
  );

  return response.data;
};


export const exportQuestions = async (type = "all") => {
  const response = await axiosInstance.get("/questions/export", {
    params: {
      type,
      download: true,
    },
    responseType: "blob",
  });

  return response;
};


export const importQuestions = async (questions) => {
  const response = await axiosInstance.post("/questions/import", {
    questions,
  });

  return response.data;
};