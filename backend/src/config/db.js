const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Connection pool (equivalent to Spring's spring.datasource.* config)
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "algoarena",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Verify the connection works before the server starts serving requests
async function testConnection() {
  const connection = await pool.getConnection();
  console.log("MySQL connection established successfully.");
  connection.release();
}

// Equivalent of config/AdminInitializer.java:
// creates a default ADMIN user on first run if one does not already exist.
async function seedAdminUser() {
  const [rows] = await pool.query(
    "SELECT id FROM users WHERE email = ?",
    ["admin@algoarena.com"]
  );

  if (rows.length === 0) {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await pool.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
      ["admin", "admin@algoarena.com", hashedPassword, "ADMIN"]
    );

    console.log("======================================");
    console.log(" Default Admin Created Successfully");
    console.log(" Email    : admin@algoarena.com");
    console.log(" Password : admin123");
    console.log("======================================");
  }
}

module.exports = { pool, testConnection, seedAdminUser };
