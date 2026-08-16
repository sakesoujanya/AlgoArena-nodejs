const submissionService = require("../services/submissionService");

async function addSubmission(req, res, next) {
  try {
    const { code, language, problem, problemId, user } = req.body;

    const resolvedProblemId = problemId || problem?.id;
    const resolvedUserId = req.user?.id || user?.id;

    if (!code || !resolvedProblemId) {
      return res.status(400).json({ success: false, message: "code and problemId are required" });
    }

    const submission = await submissionService.addSubmission({
      code,
      language,
      userId: resolvedUserId,
      problemId: resolvedProblemId,
    });

    res.status(201).json(submission);
  } catch (err) {
    next(err);
  }
}

async function getAllSubmissions(req, res, next) {
  try {
    const submissions = await submissionService.getAllSubmissions();
    res.json(submissions);
  } catch (err) {
    next(err);
  }
}

async function getSubmission(req, res, next) {
  try {
    const submission = await submissionService.getSubmission(req.params.id);
    res.json(submission);
  } catch (err) {
    next(err);
  }
}

async function getUserSubmissions(req, res, next) {
  try {
    const submissions = await submissionService.getUserSubmissions(req.params.userId);
    res.json(submissions);
  } catch (err) {
    next(err);
  }
}

async function getProblemSubmissions(req, res, next) {
  try {
    const submissions = await submissionService.getProblemSubmissions(req.params.problemId);
    res.json(submissions);
  } catch (err) {
    next(err);
  }
}

module.exports = { addSubmission, getAllSubmissions, getSubmission, getUserSubmissions, getProblemSubmissions };
