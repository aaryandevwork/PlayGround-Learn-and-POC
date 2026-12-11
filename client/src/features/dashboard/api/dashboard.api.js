import { axiosInstance } from "../../../config/axiosInstance";

export const getStudentDashboardStats = async () => {
  const response = await axiosInstance.get("/dashboard/student");

  return response.data.data;
};

export const getContinuePracticingQuestions = async () => {
  const response = await axiosInstance.get("/questions");

  return response.data.data;
};