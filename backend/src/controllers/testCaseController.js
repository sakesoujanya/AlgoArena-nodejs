const testCaseService = require("../services/testCaseService");

async function addTestCase(req, res, next) {
  try {
    const testCase = await testCaseService.saveTestCase(req.body);
    res.status(201).json(testCase);
  } catch (err) {
    next(err);
  }
}

async function getTestCases(req, res, next) {
  try {
    const testCases = await testCaseService.getTestCasesByProblem(req.params.problemId);
    res.json(testCases);
  } catch (err) {
    next(err);
  }
}

module.exports = { addTestCase, getTestCases };
