const express = require("express");
const router = express.Router();
const contestController = require("../controllers/contestController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, adminOnly, contestController.createContest);
router.get("/", contestController.getAllContests);
router.get("/:id", contestController.getContest);

module.exports = router;
