import { axiosInstance } from "../../../config/axiosInstance";

export const getMySubmissions = async (params) => {
  const response = await axiosInstance.get("/submission/me", { params });
  return response.data;
};
