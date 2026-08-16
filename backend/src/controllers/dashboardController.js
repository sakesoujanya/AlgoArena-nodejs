const dashboardService = require("../services/dashboardService");

async function getDashboard(req, res, next) {
  try {
    const dashboard = await dashboardService.getDashboard(req.params.userId);
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboard };
