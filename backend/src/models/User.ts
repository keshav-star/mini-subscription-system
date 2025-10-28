import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  password: string;
  subscriptionRef?: mongoose.Types.ObjectId;
}

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    subscriptionRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserSubscription",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);
