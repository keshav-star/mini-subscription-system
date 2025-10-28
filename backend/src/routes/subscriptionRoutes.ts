import { Router } from "express";
import {
  createSubscriptionPlan,
  getAllSubscriptionPlans,
  subscribeUser,
  getUserSubscription,
} from "../controllers/subscriptionController";
import authMiddleware from "../middleware/auth";

const router = Router();

router.post("/subscriptions", authMiddleware, createSubscriptionPlan);
// Public: list all plans
router.get("/subscriptions", getAllSubscriptionPlans);
router.post("/users/:id/subscribe", authMiddleware, subscribeUser);
router.get("/users/:id/subscription", authMiddleware, getUserSubscription);

export default router;
