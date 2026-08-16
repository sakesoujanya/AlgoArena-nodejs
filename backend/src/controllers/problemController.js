const problemService = require("../services/problemService");

async function addProblem(req, res, next) {
  try {
    const problem = await problemService.addProblem(req.body);
    res.status(201).json(problem);
  } catch (err) {
    next(err);
  }
}

async function getAllProblems(req, res, next) {
  try {
    const problems = await problemService.getAllProblems();
    res.json(problems);
  } catch (err) {
    next(err);
  }
}

async function getProblem(req, res, next) {
  try {
    const problem = await problemService.getProblem(req.params.id);
    res.json(problem);
  } catch (err) {
    next(err);
  }
}

async function updateProblem(req, res, next) {
  try {
    const problem = await problemService.updateProblem(req.params.id, req.body);
    res.json(problem);
  } catch (err) {
    next(err);
  }
}

async function deleteProblem(req, res, next) {
  try {
    await problemService.deleteProblem(req.params.id);
    // Original endpoint returned a plain string body - preserved here.
    res.type("text/plain").send("Problem Deleted Successfully");
  } catch (err) {
    next(err);
  }
}

module.exports = { addProblem, getAllProblems, getProblem, updateProblem, deleteProblem };
