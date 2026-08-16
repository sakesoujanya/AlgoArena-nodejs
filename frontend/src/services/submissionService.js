import api from "./api";

export const submissionService = {
  createSubmission: async (submissionData) => {
    const response = await api.post(
        "/submissions",
        submissionData
    );

    return response.data;
  },

  getAllSubmissions: async () => {
    const response = await api.get(
        "/submissions"
    );

    return response.data;
  },

  getSubmissionById: async (id) => {
    const response = await api.get(
        `/submissions/${id}`
    );

    return response.data;
  },

  getUserSubmissions: async (userId) => {
    const response = await api.get(
        `/submissions/user/${userId}`
    );

    return response.data;
  },

  // Alias kept for backward compatibility: Submissions.jsx and Profile.jsx
  // call this name, while other pages call getUserSubmissions(). Both hit
  // the same endpoint.
  getSubmissionsByUser: async (userId) => {
    const response = await api.get(
        `/submissions/user/${userId}`
    );

    return response.data;
  },

  getSubmissionsByProblem: async (
      problemId
  ) => {
    const response = await api.get(
        `/submissions/problem/${problemId}`
    );

    return response.data;
  }
};
