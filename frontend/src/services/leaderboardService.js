import api from "./api";

export const leaderboardService = {
  getLeaderboard: async () => {
    const response = await api.get(
        "/leaderboard"
    );

    return response.data;
  },

  getUserRank: async (userId) => {
    const response = await api.get(
        `/leaderboard/user/${userId}`
    );

    return response.data;
  },

  updateLeaderboard: async (data) => {
    const response = await api.post(
        "/leaderboard",
        data
    );

    return response.data;
  },
};