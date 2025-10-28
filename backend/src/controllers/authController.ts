import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

// Hardcoded user credentials for demo
const DEMO_USER = {
  email: "demo@example.com",
  password: "demo123",
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    // Check if credentials match hardcoded user
    if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Get or create the demo user
    let user = await User.findOne({ email });

    if (!user) {
      const hashedPassword = await bcrypt.hash(DEMO_USER.password, 12);
      user = await User.create({
        email: DEMO_USER.email,
        password: hashedPassword,
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "fallback_secret",
      { expiresIn: "1h" }
    );

    res.status(200).json({
      token,
      userId: user._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
