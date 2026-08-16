const contestService = require("../services/contestService");

async function createContest(req, res, next) {
  try {
    const contest = await contestService.createContest(req.body);
    res.status(201).json(contest);
  } catch (err) {
    next(err);
  }
}

async function getAllContests(req, res, next) {
  try {
    const contests = await contestService.getAllContests();
    res.json(contests);
  } catch (err) {
    next(err);
  }
}

async function getContest(req, res, next) {
  try {
    const contest = await contestService.getContest(req.params.id);
    res.json(contest);
  } catch (err) {
    next(err);
  }
}

module.exports = { createContest, getAllContests, getContest };
