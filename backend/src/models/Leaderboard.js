const { pool } = require("../config/db");

const BASE_SELECT = `
  SELECT l.id, l.problems_solved AS problemsSolved, l.score,
         u.id AS user_id, u.username AS user_username, u.email AS user_email, u.role AS user_role
  FROM leaderboard l
  LEFT JOIN users u ON l.user_id = u.id
`;

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    problemsSolved: row.problemsSolved,
    score: row.score,
    user: row.user_id
      ? { id: row.user_id, username: row.user_username, email: row.user_email, role: row.user_role }
      : null,
  };
}

async function findAll() {
  const [rows] = await pool.query(`${BASE_SELECT} ORDER BY l.score DESC`);
  return rows.map(mapRow);
}

async function findByUserId(userId) {
  const [rows] = await pool.query(`${BASE_SELECT} WHERE l.user_id = ?`, [userId]);
  return mapRow(rows[0]);
}

// Upsert: create a leaderboard row for the user if one doesn't exist yet,
// otherwise update it. Mirrors JPA's save() semantics for a @OneToOne entity.
async function save({ userId, problemsSolved, score }) {
  const [existingRows] = await pool.query("SELECT id FROM leaderboard WHERE user_id = ?", [userId]);

  if (existingRows.length > 0) {
    await pool.query(
      "UPDATE leaderboard SET problems_solved = ?, score = ? WHERE user_id = ?",
      [problemsSolved, score, userId]
    );
  } else {
    await pool.query(
      "INSERT INTO leaderboard (problems_solved, score, user_id) VALUES (?, ?, ?)",
      [problemsSolved, score, userId]
    );
  }

  return findByUserId(userId);
}

module.exports = { findAll, findByUserId, save };
