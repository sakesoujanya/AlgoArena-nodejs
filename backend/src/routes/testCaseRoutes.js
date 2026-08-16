const express = require("express");
const router = express.Router();
const testCaseController = require("../controllers/testCaseController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, adminOnly, testCaseController.addTestCase);
router.get("/problem/:problemId", testCaseController.getTestCases);

module.exports = router;
