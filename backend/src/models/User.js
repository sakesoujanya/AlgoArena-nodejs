const { pool } = require("../config/db");

// Strips the password hash before sending a user back to the client.
function toSafeUser(row) {
  if (!row) return null;
  const { password, ...safe } = row;
  return safe;
}

async function findByEmail(email) {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0] || null;
}

async function create({ username, email, password, role = "USER" }) {
  const [result] = await pool.query(
    "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
    [username, email, password, role]
  );
  return findById(result.insertId);
}

async function count() {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM users");
  return rows[0].total;
}

module.exports = { findByEmail, findById, create, count, toSafeUser };
