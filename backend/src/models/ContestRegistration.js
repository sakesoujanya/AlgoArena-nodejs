const { pool } = require("../config/db");

async function exists(userId, contestId) {
  const [rows] = await pool.query(
    "SELECT id FROM contest_registrations WHERE user_id = ? AND contest_id = ?",
    [userId, contestId]
  );
  return rows.length > 0;
}

async function create(userId, contestId) {
  const [result] = await pool.query(
    "INSERT INTO contest_registrations (user_id, contest_id) VALUES (?, ?)",
    [userId, contestId]
  );
  return result.insertId;
}

async function findByUserId(userId) {
  const [rows] = await pool.query(
    "SELECT id, user_id AS userId, contest_id AS contestId FROM contest_registrations WHERE user_id = ?",
    [userId]
  );
  return rows;
}

async function countByUserId(userId) {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS total FROM contest_registrations WHERE user_id = ?",
    [userId]
  );
  return rows[0].total;
}

module.exports = { exists, create, findByUserId, countByUserId };
