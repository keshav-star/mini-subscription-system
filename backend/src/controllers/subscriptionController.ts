import { Request, Response } from "express";
import SubscriptionPlan from "../models/SubscriptionPlan";
import UserSubscription from "../models/UserSubscription";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth";

export const createSubscriptionPlan = async (req: Request, res: Response) => {
  try {
    const { name, price, durationDays } = req.body;
    const plan = await SubscriptionPlan.create({
      name,
      price,
      durationDays,
    });
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: "Error creating subscription plan" });
  }
};

export const getAllSubscriptionPlans = async (req: Request, res: Response) => {
  try {
    const plans = await SubscriptionPlan.find();
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Error fetching subscription plans" });
  }
};

export const subscribeUser = async (req: Request, res: Response) => {
  try {
    const { id: userId } = req.params;
    const { planId } = req.body;

    const plan = await SubscriptionPlan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: "Subscription plan not found" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + plan.durationDays);

    const subscription = await UserSubscription.create({
      userId,
      planId,
      expiryDate,
      isActive: true,
    });

    // Update user's subscription reference
    user.subscriptionRef = subscription._id as any;
    await user.save();

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: "Error creating subscription" });
  }
};

export const getUserSubscription = async (req: AuthRequest, res: Response) => {
  try {
    const { id: userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.subscriptionRef) {
      return res.status(404).json({ message: "No active subscription found" });
    }

    const subscription = await UserSubscription.findById(
      user.subscriptionRef
    ).populate("planId");

    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    // Update isActive status based on current date
    subscription.isActive = subscription.expiryDate > new Date();
    await subscription.save();

    res.status(200).json(subscription);
  } catch (error) {
    res.status(500).json({ message: "Error fetching subscription" });
  }
};
