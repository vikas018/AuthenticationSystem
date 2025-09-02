import User from "../models/UserModel.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const generateToken = () => {
  return crypto.randomBytes(32).toString("hex"); // 64-character token
};

export const register = async (req, res) => {
  // Logic for user registration
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const token = generateToken();

    const newUser = new User({
      email,
      password: hashedPassword,
      verifyToken: token,
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully", token });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error });
  }
};

export const verify = async (req, res) => {
  // Logic for user verification
  try {
    const { token } = req.query;
    const user = await User.findOne({ verifyToken: token });
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }
    user.isVerified = true;
    user.verifyToken = undefined; // Clear the token
    await user.save();
    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "Verification failed", error });
  }
};

export const login = async (req, res) => {
  // Logic for user login
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    if (!user.isVerified) {
      return res.status(401).json({ message: "Email not verified" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    res.status(401).json({ message: "Login failed", error });
  }
};
