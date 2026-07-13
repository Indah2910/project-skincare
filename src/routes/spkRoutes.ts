import express from "express";
import { calculate } from "../controllers/spkController";
import { optionalAuth } from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/calculate", optionalAuth, calculate);

export default router;