import { axiosInstance } from "../../../../config/axiosInstance.js";

const SUBMISSION_API = "/submission";

// Get all submissions for admin with filters and pagination
export const getAdminSubmissions = async (params = {}) => {
  const response = await axiosInstance.get(`${SUBMISSION_API}/admin`, {
    params,
  });

  return response.data;
};

// Get a single submission detail for admin
export const getAdminSubmissionById = async (id) => {
  const response = await axiosInstance.get(
    `${SUBMISSION_API}/admin/${id}`,
  );

  return response.data;
};