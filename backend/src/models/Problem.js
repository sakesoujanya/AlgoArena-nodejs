const { pool } = require("../config/db");

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    difficulty: row.difficulty,
    inputFormat: row.input_format,
    outputFormat: row.output_format,
    sampleInput: row.sample_input,
    sampleOutput: row.sample_output,
  };
}

async function findAll() {
  const [rows] = await pool.query("SELECT * FROM problems ORDER BY id DESC");
  return rows.map(mapRow);
}

async function findById(id) {
  const [rows] = await pool.query("SELECT * FROM problems WHERE id = ?", [id]);
  return mapRow(rows[0]);
}

async function create({ title, description, difficulty, inputFormat, outputFormat, sampleInput, sampleOutput }) {
  const [result] = await pool.query(
    `INSERT INTO problems (title, description, difficulty, input_format, output_format, sample_input, sample_output)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, description, difficulty, inputFormat, outputFormat, sampleInput, sampleOutput]
  );
  return findById(result.insertId);
}

async function update(id, { title, description, difficulty, inputFormat, outputFormat, sampleInput, sampleOutput }) {
  await pool.query(
    `UPDATE problems SET title = ?, description = ?, difficulty = ?, input_format = ?,
     output_format = ?, sample_input = ?, sample_output = ? WHERE id = ?`,
    [title, description, difficulty, inputFormat, outputFormat, sampleInput, sampleOutput, id]
  );
  return findById(id);
}

async function remove(id) {
  await pool.query("DELETE FROM problems WHERE id = ?", [id]);
}

async function count() {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM problems");
  return rows[0].total;
}

module.exports = { findAll, findById, create, update, remove, count };
