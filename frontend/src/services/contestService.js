import api from "./api";

export const contestService = {
  getContests: async () => {
    const response = await api.get("/contests");
    return response.data;
  },

  registerForContest: async (
      userId,
      contestId
  ) => {

    const response = await api.post(
        `/contest-registration/${userId}/${contestId}`
    );

    return response.data;
  },

  createContest: async (contestData) => {
    const response = await api.post(
        "/contests",
        contestData
    );

    return response.data;
  }
};