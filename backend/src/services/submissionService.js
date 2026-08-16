const Submission = require("../models/Submission");
const { executeCode } = require("./codeExecutionService");

async function addSubmission({ code, language, userId, problemId }) {
  const start = Date.now();
  const output = executeCode(code);
  const end = Date.now();

  const executionTime = `${end - start} ms`;
  const status = output === "Hello" ? "Accepted" : "Wrong Answer";

  return Submission.create({ code, language, status, executionTime, userId, problemId });
}

async function getAllSubmissions() {
  return Submission.findAll();
}

async function getSubmission(id) {
  const submission = await Submission.findById(id);
  if (!submission) {
    const err = new Error("Submission not found");
    err.statusCode = 404;
    throw err;
  }
  return submission;
}

async function getUserSubmissions(userId) {
  return Submission.findByUserId(userId);
}

async function getProblemSubmissions(problemId) {
  return Submission.findByProblemId(problemId);
}

module.exports = { addSubmission, getAllSubmissions, getSubmission, getUserSubmissions, getProblemSubmissions };
