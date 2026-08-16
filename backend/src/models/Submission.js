const { pool } = require("../config/db");

// Selects a submission joined with its user and problem, matching the shape
// the original Spring Boot app returned (nested "user" and "problem" objects
// via JPA @ManyToOne serialization). The password hash is deliberately
// excluded from the nested user object.
const BASE_SELECT = `
  SELECT
    s.id, s.code, s.language, s.status, s.execution_time AS executionTime, s.submitted_at AS submittedAt,
    u.id AS user_id, u.username AS user_username, u.email AS user_email, u.role AS user_role,
    p.id AS problem_id, p.title AS problem_title, p.difficulty AS problem_difficulty
  FROM submissions s
  LEFT JOIN users u ON s.user_id = u.id
  LEFT JOIN problems p ON s.problem_id = p.id
`;

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    code: row.code,
    language: row.language,
    status: row.status,
    executionTime: row.executionTime,
    submittedAt: row.submittedAt,
    user: row.user_id
      ? { id: row.user_id, username: row.user_username, email: row.user_email, role: row.user_role }
      : null,
    problem: row.problem_id
      ? { id: row.problem_id, title: row.problem_title, difficulty: row.problem_difficulty }
      : null,
  };
}

async function findAll() {
  const [rows] = await pool.query(`${BASE_SELECT} ORDER BY s.id DESC`);
  return rows.map(mapRow);
}

async function findById(id) {
  const [rows] = await pool.query(`${BASE_SELECT} WHERE s.id = ?`, [id]);
  return mapRow(rows[0]);
}

async function findByUserId(userId) {
  const [rows] = await pool.query(`${BASE_SELECT} WHERE s.user_id = ? ORDER BY s.id DESC`, [userId]);
  return rows.map(mapRow);
}

async function findByProblemId(problemId) {
  const [rows] = await pool.query(`${BASE_SELECT} WHERE s.problem_id = ? ORDER BY s.id DESC`, [problemId]);
  return rows.map(mapRow);
}

async function create({ code, language, status, executionTime, userId, problemId }) {
  const [result] = await pool.query(
    "INSERT INTO submissions (code, language, status, execution_time, user_id, problem_id) VALUES (?, ?, ?, ?, ?, ?)",
    [code, language, status, executionTime, userId || null, problemId || null]
  );
  return findById(result.insertId);
}

async function countByUserId(userId) {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM submissions WHERE user_id = ?", [userId]);
  return rows[0].total;
}

async function countByUserIdAndStatus(userId, status) {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS total FROM submissions WHERE user_id = ? AND status = ?",
    [userId, status]
  );
  return rows[0].total;
}

async function count() {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM submissions");
  return rows[0].total;
}

module.exports = {
  findAll,
  findById,
  findByUserId,
  findByProblemId,
  create,
  countByUserId,
  countByUserIdAndStatus,
  count,
};
