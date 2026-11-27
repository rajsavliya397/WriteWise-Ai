import express from "express";

import {
  generateEmail,
  generateContent,
  chatbot
} from "../controllers/aiController.js";

const router = express.Router();

// Email Generation
router.post("/email", generateEmail);

// Content Generation
router.post("/content", generateContent);

// AI Chatbot
router.post("/chat", chatbot);

export default router;