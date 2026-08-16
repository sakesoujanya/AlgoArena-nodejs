const Contest = require("../models/Contest");

async function createContest(data) {
  if (!data.title) {
    const err = new Error("Title is required");
    err.statusCode = 400;
    throw err;
  }
  return Contest.create(data);
}

async function getAllContests() {
  return Contest.findAll();
}

async function getContest(id) {
  const contest = await Contest.findById(id);
  if (!contest) {
    const err = new Error("Contest not found");
    err.statusCode = 404;
    throw err;
  }
  return contest;
}

module.exports = { createContest, getAllContests, getContest };
