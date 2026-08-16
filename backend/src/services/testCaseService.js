const TestCase = require("../models/TestCase");

async function saveTestCase(data) {
  if (!data.problemId && !data.problem?.id) {
    const err = new Error("problemId is required");
    err.statusCode = 400;
    throw err;
  }
  const problemId = data.problemId || data.problem.id;
  return TestCase.create({ ...data, problemId });
}

async function getTestCasesByProblem(problemId) {
  return TestCase.findByProblemId(problemId);
}

module.exports = { saveTestCase, getTestCasesByProblem };
