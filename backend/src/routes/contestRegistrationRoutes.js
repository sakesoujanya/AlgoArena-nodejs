const express = require("express");
const router = express.Router();
const contestRegistrationController = require("../controllers/contestRegistrationController");
const { protect } = require("../middleware/authMiddleware");

router.post("/:userId/:contestId", protect, contestRegistrationController.register);
router.get("/user/:userId", contestRegistrationController.getUserContests);

module.exports = router;
