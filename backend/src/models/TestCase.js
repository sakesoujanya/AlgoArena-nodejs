const { pool } = require("../config/db");

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    input: row.input,
    expectedOutput: row.expected_output,
    hidden: !!row.hidden,
    problem: row.problem_id ? { id: row.problem_id } : null,
  };
}

async function create({ input, expectedOutput, hidden, problemId }) {
  const [result] = await pool.query(
    "INSERT INTO test_cases (input, expected_output, hidden, problem_id) VALUES (?, ?, ?, ?)",
    [input, expectedOutput, !!hidden, problemId]
  );
  const [rows] = await pool.query("SELECT * FROM test_cases WHERE id = ?", [result.insertId]);
  return mapRow(rows[0]);
}

async function findByProblemId(problemId) {
  const [rows] = await pool.query("SELECT * FROM test_cases WHERE problem_id = ?", [problemId]);
  return rows.map(mapRow);
}

module.exports = { create, findByProblemId };
