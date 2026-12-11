
import { axiosInstance } from "../../../config/axiosInstance"

export const getLeaderboard = async ({ page = 1, limit = 10 } = {}) => {
  const response = await axiosInstance.get("/leaderboard", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};
