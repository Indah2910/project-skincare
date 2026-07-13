import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware";
import { requireRole } from "../middlewares/roleGuard";
import {
  upsertRating,
  getRatingsByProduct,
  getAllRatings,
  deleteRating,
  getTestimonials,
} from "../controllers/ratingController";

const router = Router();

router.post("/", authenticate, upsertRating);
router.get("/testimonials", getTestimonials);
router.get("/product/:productId", getRatingsByProduct);
router.get("/", authenticate, requireRole("super_admin"), getAllRatings);
router.delete("/:id", authenticate, requireRole("super_admin"), deleteRating);

export default router;