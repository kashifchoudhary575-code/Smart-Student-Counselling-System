const express = require("express");
const router = express.Router();
const { requireStudentAuth } = require("../middleware/auth");
const { Question, Answer } = require("../models");
const { getChatbotAnswer } = require("../controllers/aiService");

// POST /api/chat  -> ask the AI chatbot a question, saves Q&A to DB
router.post("/", requireStudentAuth, async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || !question.trim()) return res.status(400).json({ error: "Question is required" });

    const questionRow = await Question.create({
      student_id: req.student.student_id,
      question_text: question.trim(),
    });

    const { text, source } = await getChatbotAnswer(question);

    const answerRow = await Answer.create({
      question_id: questionRow.question_id,
      ai_response: text,
      source,
    });

    res.json({
      question: questionRow.question_text,
      answer: answerRow.ai_response,
      source: answerRow.source,
      created_at: questionRow.created_at,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chatbot failed to respond. Please try again." });
  }
});

// GET /api/chat/history -> a student's past questions & answers
router.get("/history", requireStudentAuth, async (req, res) => {
  try {
    const questions = await Question.findAll({
      where: { student_id: req.student.student_id },
      include: [{ model: Answer }],
      order: [["created_at", "DESC"]],
      limit: 50,
    });
    res.json({ history: questions });
  } catch (err) {
    res.status(500).json({ error: "Could not load history" });
  }
});

module.exports = router;
