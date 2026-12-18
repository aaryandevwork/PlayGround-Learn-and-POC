import {axiosInstance} from "../../../../config/axiosInstance.js";

const USERS_API = "/users";

export const getAllUsers = async (params = {}) => {
  const response = await axiosInstance.get(USERS_API, {
    params,
  });

  return response.data;
};

export const updateUser = async (userId, userData) => {
  const response = await axiosInstance.patch(
    `${USERS_API}/${userId}`,
    userData,
  );

  return response.data;
};

export const changeUserPassword = async (userId, password) => {
  const response = await axiosInstance.patch(
    `${USERS_API}/${userId}/password`,
    { password },
  );

  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await axiosInstance.delete(`${USERS_API}/${userId}`);

  return response.data;
};