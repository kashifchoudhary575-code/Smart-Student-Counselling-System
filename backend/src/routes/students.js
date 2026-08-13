const express = require("express");
const router = express.Router();
const { requireStudentAuth } = require("../middleware/auth");
const { Student } = require("../models");

// GET current student profile
router.get("/profile", requireStudentAuth, async (req, res) => {
  const student = await Student.findByPk(req.student.student_id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json({ student });
});

// UPDATE profile (education level, interest, city)
router.put("/profile", requireStudentAuth, async (req, res) => {
  const { education_level, interest, city } = req.body;
  const student = await Student.findByPk(req.student.student_id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  await student.update({ education_level, interest, city });
  res.json({ student });
});

module.exports = router;
