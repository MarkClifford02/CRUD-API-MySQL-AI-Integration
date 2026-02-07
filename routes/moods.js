import express from "express";
import { db } from "../db.js";
import { getAIResponse } from "../services/aiService.js";

const router = express.Router();

// GET all moods with AI responses
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.id, u.full_name, m.mood, r.ai_message
       FROM mood_entries m
       JOIN users u ON u.id = m.user_id
       LEFT JOIN ai_responses r ON r.mood_entry_id = m.id`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST new mood + AI response
router.post("/", async (req, res) => {
  try {
    const { user_id, mood_text } = req.body;

    // Insert mood
    const [result] = await db.query(
      "INSERT INTO mood_entries (user_id, mood) VALUES (?, ?)",
      [user_id, mood_text]
    );
    const moodId = result.insertId;

    // Generate AI response
    const aiMessage = await getAIResponse(mood_text);

    // Insert AI response linked to mood
    await db.query(
      "INSERT INTO ai_responses (mood_entry_id, ai_message) VALUES (?, ?)",
      [moodId, aiMessage]
    );

    res.json({ id: moodId, user_id, mood: mood_text, ai_message: aiMessage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;