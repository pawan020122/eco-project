import "dotenv/config";
console.log("Current directory:", process.cwd());

console.log(
  "OpenCage key exists:",
  !!process.env.OPENCAGE_API_KEY
);
import express from "express";
import database from "./utils/database.js";
import userRouter from "./route/UserRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import geoRouter from "./route/routeRouter.js";
import chat from "./route/chatRoute.js";
import ecoRoutes from "./route/ecoRoutes.js";
import city from "./route/cityPollution.js";
import router from "./route/challengeRoutes.js";
import AiRouter from "./route/ecoAi.js";
import billrouter from "./route/billRoutes.js";
import storeRouter from "./route/storeRoute.js";
import communityRouter from "./route/communityRoutes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5175",
  "http://localhost:5174",
  "http://localhost:5173",
  "https://ecosense-8.onrender.com",
  "https://timely-pastelito-b3d105.netlify.app",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

await database();

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

/* ROUTES */
app.use("/api/v1", userRouter);
app.use("/api/v2", geoRouter);
app.use("/api/v3", chat);
app.use("/api/v4", ecoRoutes);
app.use("/api/v5", city);
app.use("/api/v6", router);
app.use("/api/v7", AiRouter);
app.use("/api/v8", billrouter);
app.use("/api/v9", storeRouter);
app.use("/api/v11", communityRouter);

/* PORT (Render compatible) */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});