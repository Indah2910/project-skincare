import Express from "express";
import { calculate } from "../controllers/spkController";

const router = Express.Router();

router.post("/calculate", calculate);

export default router;