import { axiosInstance } from "../../../../config/axiosInstance.js";

export const getAdminDashboard = async () => {
    const response = await axiosInstance.get("/dashboard/admin");
    return response.data;
};