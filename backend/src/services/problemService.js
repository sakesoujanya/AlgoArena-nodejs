const Problem = require("../models/Problem");

async function addProblem(data) {
  if (!data.title || !data.description) {
    const err = new Error("Title and description are required");
    err.statusCode = 400;
    throw err;
  }
  return Problem.create(data);
}

async function getAllProblems() {
  return Problem.findAll();
}

async function getProblem(id) {
  const problem = await Problem.findById(id);
  if (!problem) {
    const err = new Error("Problem not found");
    err.statusCode = 404;
    throw err;
  }
  return problem;
}

async function updateProblem(id, data) {
  const existing = await Problem.findById(id);
  if (!existing) {
    const err = new Error("Problem not found");
    err.statusCode = 404;
    throw err;
  }
  return Problem.update(id, { ...existing, ...data });
}

async function deleteProblem(id) {
  const existing = await Problem.findById(id);
  if (!existing) {
    const err = new Error("Problem not found");
    err.statusCode = 404;
    throw err;
  }
  await Problem.remove(id);
}

module.exports = { addProblem, getAllProblems, getProblem, updateProblem, deleteProblem };
