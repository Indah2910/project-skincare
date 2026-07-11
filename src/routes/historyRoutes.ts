import express from "express";
import { getHistory, getAllHistory } from "../controllers/historyController";
import { authenticate } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/", authenticate, getHistory);
router.get("/all", authenticate, getAllHistory);

export default router;