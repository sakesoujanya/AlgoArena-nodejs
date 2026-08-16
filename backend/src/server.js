require("dotenv").config();
const app = require("./app");
const { testConnection, seedAdminUser } = require("./config/db");

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await testConnection();
    await seedAdminUser();

    app.listen(PORT, () => {
      console.log(`AlgoArena backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

start();
