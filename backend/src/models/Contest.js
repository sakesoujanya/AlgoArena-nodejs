const { pool } = require("../config/db");

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    difficulty: row.difficulty,
    startTime: row.start_time,
    endTime: row.end_time,
    duration: row.duration,
    participants: row.participants,
    status: row.status,
  };
}

async function findAll() {
  const [rows] = await pool.query("SELECT * FROM contests ORDER BY start_time DESC");
  return rows.map(mapRow);
}

async function findById(id) {
  const [rows] = await pool.query("SELECT * FROM contests WHERE id = ?", [id]);
  return mapRow(rows[0]);
}

async function create({ title, description, difficulty, startTime, endTime, duration, participants, status }) {
  const [result] = await pool.query(
    `INSERT INTO contests (title, description, difficulty, start_time, end_time, duration, participants, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, description, difficulty, startTime || null, endTime || null, duration || null, participants || 0, status || "Upcoming"]
  );
  return findById(result.insertId);
}

async function count() {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM contests");
  return rows[0].total;
}

module.exports = { findAll, findById, create, count };
