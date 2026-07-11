import express from "express";
import { getUsers, createUser, updateUser, deleteUser, getUserById } from "../controllers/userConntroller";
import { authenticate } from "../middlewares/authMiddleware";


const router = express.Router();

router.get("/", authenticate, getUsers);
router.post("/", authenticate, createUser);
router.put("/:id", authenticate, updateUser);
router.delete("/:id", authenticate, deleteUser);
router.get("/:id", authenticate, getUserById);

export default router;