import { axiosInstance } from "../../../config/axiosInstance";

// Fetch Python question
export const getPythonQuestion = async (questionId) => {
  const response = await axiosInstance.get(`/questions/${questionId}`);
  return response.data.data;
};

// Run Python code
export const executePythonCode = async (code, input) => {
  const response = await axiosInstance.post("/code/python", {
    code,
    input,
  });

  return response.data;
};

// Submit Python solution
export const submitPythonSolution = async (questionId, code) => {
  const response = await axiosInstance.post("/code/python/submit", {
    questionId,
    code,
  });

  return response.data;
};