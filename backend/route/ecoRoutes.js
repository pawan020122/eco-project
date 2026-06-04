import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import {
  ecoScoreController,
  getLatestAssessment,
  updateEcoAssessment,
  getLeaderboard,
} from "../controller/ecoScoreController.js";

const router = express.Router();

// Create a new assessment
router.post("/eco", isAuthenticated, ecoScoreController);

// Get latest assessment for current user
router.get("/eco/latest", isAuthenticated, getLatestAssessment);

// Update an existing assessment
router.put("/eco/:assessmentId", isAuthenticated, updateEcoAssessment);

// Leaderboard (public)
router.get("/leader", getLeaderboard);

export default router;
