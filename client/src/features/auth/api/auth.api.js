import { axiosInstance } from "../../../config/axiosInstance";

// Login user
export const loginApi = async (credentials) => {
  const response = await axiosInstance.post("/auth/login", credentials);
  return response.data;
};

// Register user
export const registerApi = async (userData) => {
  const response = await axiosInstance.post("/auth/register", userData);
  return response.data;
};

// Get current logged-in user profile
export const getCurrentUserApi = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data;
};

// Refresh access token
export const refreshSessionApi = async () => {
  const response = await axiosInstance.post("/auth/refresh");
  return response.data;
};

// Logout user
export const logoutApi = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};
