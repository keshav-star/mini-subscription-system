import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/subscription-system";

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB for seeding");

  // Models
  const User = (await import("../models/User")).default;
  const SubscriptionPlan = (await import("../models/SubscriptionPlan")).default;

  // Demo user
  const demoEmail = "demo@example.com";
  const demoPassword = "demo123";

  let user = await User.findOne({ email: demoEmail });
  if (!user) {
    const hashed = await bcrypt.hash(demoPassword, 12);
    user = await User.create({ email: demoEmail, password: hashed });
    console.log("Created demo user:", (user as any)._id.toString());
  } else {
    console.log("Demo user already exists:", (user as any)._id.toString());
  }

  // Subscription plans to add
  const plans = [
    { name: "Basic", price: 5, durationDays: 30 },
    { name: "Pro", price: 12, durationDays: 90 },
    { name: "Annual", price: 100, durationDays: 365 },
  ];

  for (const p of plans) {
    const existing = await SubscriptionPlan.findOne({ name: p.name });
    if (!existing) {
      const created = await SubscriptionPlan.create(p as any);
      console.log(
        "Created plan:",
        (created as any).name,
        (created as any)._id.toString()
      );
    } else {
      console.log(
        "Plan exists:",
        (existing as any).name,
        (existing as any)._id.toString()
      );
    }
  }

  console.log("\nSeeding complete.");
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
