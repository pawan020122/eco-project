import express from "express";
import { getEcoStores } from "../controller/storeController.js";

const router = express.Router();

// GET /api/v10/store?city=Delhi
router.get("/store", getEcoStores);

export default router;
