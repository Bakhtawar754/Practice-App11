import express from "express";
import jwt from "jsonwebtoken";
import Feedback from "../models/feedback.js";

const router = express.Router();

// Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1]; // Bearer TOKEN
  if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // contains user.id and user.role
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token." });
  }
};

// POST /api/feedback - Add feedback
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { feedback, rating } = req.body;

    if (!feedback) return res.status(400).json({ message: "Feedback is required" });

    const newFeedback = new Feedback({
      user: req.user.id,
      feedback,
      rating: Number(rating) || 5
    });

    await newFeedback.save();
    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/feedback - Get all feedback
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate("user", "name email");
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
