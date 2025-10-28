import mongoose, { Document } from "mongoose";

export interface ISubscriptionPlan extends Document {
  name: string;
  price: number;
  durationDays: number;
}

const subscriptionPlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    durationDays: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ISubscriptionPlan>(
  "SubscriptionPlan",
  subscriptionPlanSchema
);
