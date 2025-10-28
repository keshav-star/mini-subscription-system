import mongoose, { Document } from "mongoose";

export interface IUserSubscription extends Document {
  userId: mongoose.Types.ObjectId;
  planId: mongoose.Types.ObjectId;
  expiryDate: Date;
  isActive: boolean;
}

const userSubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

userSubscriptionSchema.pre("save", function (next) {
  this.isActive = this.expiryDate > new Date();
  next();
});

export default mongoose.model<IUserSubscription>(
  "UserSubscription",
  userSubscriptionSchema
);
