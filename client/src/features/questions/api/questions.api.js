
import { axiosInstance } from "../../../config/axiosInstance";

export const getQuestions = async ({
  type,
  difficulty,
  search,
  userStatus,
  page = 1,
  limit = 10,
}) => {
  const response = await axiosInstance.get("/questions", {
    params: {
      ...(type && { type }),
      ...(difficulty && { difficulty }),
      ...(search?.trim() && { search: search.trim() }),
      ...(userStatus && { userStatus }),
      page,
      limit,
    },
  });

  return response.data;
};


export const getQuestionStats = async () => {
  const response = await axiosInstance.get("/questions/stats");
  return response.data;
};