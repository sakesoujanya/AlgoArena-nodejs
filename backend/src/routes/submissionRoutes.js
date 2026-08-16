const express = require("express");
const router = express.Router();
const submissionController = require("../controllers/submissionController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");

router.post("/", protect, submissionController.addSubmission);
router.get("/", optionalAuth, submissionController.getAllSubmissions);
// Specific paths must be registered before the generic "/:id" route,
// otherwise Express would treat "user"/"problem" as an :id value.
router.get("/user/:userId", optionalAuth, submissionController.getUserSubmissions);
router.get("/problem/:problemId", optionalAuth, submissionController.getProblemSubmissions);
router.get("/:id", optionalAuth, submissionController.getSubmission);

module.exports = router;
