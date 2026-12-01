import {axiosInstance} from "../../../../config/axiosInstance.js";

const USERS_API = "/users";

export const getAllUsers = async (params = {}) => {
  const response = await axiosInstance.get(USERS_API, {
    params,
  });

  return response.data;
};