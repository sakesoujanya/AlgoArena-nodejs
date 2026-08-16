import api from "./api";

export const dashboardService = {
    getDashboard: async (userId) => {
        const response = await api.get(
            `/dashboard/${userId}`
        );

        return response.data;
    },

    getAdminDashboard: async () => {
        const response = await api.get(
            `/admin/dashboard`
        );

        return response.data;
    },
};