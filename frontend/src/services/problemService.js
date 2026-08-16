import api from "./api";

export const problemService = {
  getAllProblems: async () => {
    const response = await api.get("/problems");
    return response.data;
  },

  getProblemById: async (id) => {
    const response = await api.get(
        `/problems/${id}`
    );

    return response.data;
  },

  createProblem: async (problemData) => {
    const response = await api.post(
        "/problems",
        problemData
    );

    return response.data;
  },

  updateProblem: async (id, problemData) => {
    const response = await api.put(
        `/problems/${id}`,
        problemData
    );

    return response.data;
  },

  deleteProblem: async (id) => {
    const response = await api.delete(
        `/problems/${id}`
    );

    return response.data;
  },

  getTestCases: async (problemId) => {
    const response = await api.get(
        `/testcases/problem/${problemId}`
    );

    return response.data;
  },

  addTestCase: async (testCaseData) => {
    const response = await api.post(
        "/testcases",
        testCaseData
    );

    return response.data;
  },
};