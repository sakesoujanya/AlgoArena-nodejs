const adminDashboardService = require("../services/adminDashboardService");

async function getDashboard(req, res, next) {
  try {
    const dashboard = await adminDashboardService.getDashboard();
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboard };
