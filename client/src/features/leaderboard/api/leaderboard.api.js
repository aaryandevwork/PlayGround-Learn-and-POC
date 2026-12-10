
import { axiosInstance } from "../../../config/axiosInstance"

export const getLeaderboard = async () => {
  const response = await axiosInstance.get("/leaderboard");

  return response.data;
};
