import { axiosInstance } from "../../../../config/axiosInstance.js";

export const getAdminDashboard = async () => {
    const response = await axiosInstance.get("/admin/dashboard");
    return response.data;
};