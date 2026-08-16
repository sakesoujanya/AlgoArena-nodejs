const express = require("express");
const router = express.Router();
const problemController = require("../controllers/problemController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, adminOnly, problemController.addProblem);
router.get("/", problemController.getAllProblems);
router.get("/:id", problemController.getProblem);
router.put("/:id", protect, adminOnly, problemController.updateProblem);
router.delete("/:id", protect, adminOnly, problemController.deleteProblem);

module.exports = router;
