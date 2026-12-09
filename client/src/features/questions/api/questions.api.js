import { axiosInstance } from "../../../config/axiosInstance";

export const getQuestions = async ({ type, page = 1, limit = 10 }) => {
  const response = await axiosInstance.get("/questions", {
    params: {
      ...(type ? { type } : {}),
      page,
      limit,
    },
  });

  return response.data;
};
