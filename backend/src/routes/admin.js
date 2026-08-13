const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { requireAdminAuth } = require("../middleware/auth");
const { Admin, Student, University, Scholarship, Question, Answer, KnowledgeBase } = require("../models");

// ---------- Admin Login ----------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ where: { email } });
  if (!admin) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, admin.password_hash);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { admin_id: admin.admin_id, name: admin.name, email: admin.email, role: admin.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("ssc_admin_token", token, { httpOnly: true, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000 });
  res.json({ admin: { name: admin.name, email: admin.email, role: admin.role }, token });
});

router.post("/logout", (req, res) => {
  res.clearCookie("ssc_admin_token");
  res.json({ message: "Logged out" });
});

// ---------- Analytics ----------
router.get("/analytics", requireAdminAuth, async (req, res) => {
  const [studentCount, questionCount, universityCount, scholarshipCount] = await Promise.all([
    Student.count(),
    Question.count(),
    University.count(),
    Scholarship.count(),
  ]);
  res.json({ studentCount, questionCount, universityCount, scholarshipCount });
});

// ---------- Manage Students ----------
router.get("/students", requireAdminAuth, async (req, res) => {
  const students = await Student.findAll({ order: [["created_at", "DESC"]] });
  res.json({ students });
});

router.delete("/students/:id", requireAdminAuth, async (req, res) => {
  await Student.destroy({ where: { student_id: req.params.id } });
  res.json({ message: "Student removed" });
});

// ---------- Manage Universities ----------
router.post("/universities", requireAdminAuth, async (req, res) => {
  const uni = await University.create(req.body);
  res.status(201).json({ university: uni });
});

router.put("/universities/:id", requireAdminAuth, async (req, res) => {
  const uni = await University.findByPk(req.params.id);
  if (!uni) return res.status(404).json({ error: "Not found" });
  await uni.update(req.body);
  res.json({ university: uni });
});

router.delete("/universities/:id", requireAdminAuth, async (req, res) => {
  await University.destroy({ where: { university_id: req.params.id } });
  res.json({ message: "University removed" });
});

// ---------- Manage Scholarships ----------
router.post("/scholarships", requireAdminAuth, async (req, res) => {
  const sch = await Scholarship.create(req.body);
  res.status(201).json({ scholarship: sch });
});

router.put("/scholarships/:id", requireAdminAuth, async (req, res) => {
  const sch = await Scholarship.findByPk(req.params.id);
  if (!sch) return res.status(404).json({ error: "Not found" });
  await sch.update(req.body);
  res.json({ scholarship: sch });
});

router.delete("/scholarships/:id", requireAdminAuth, async (req, res) => {
  await Scholarship.destroy({ where: { scholarship_id: req.params.id } });
  res.json({ message: "Scholarship removed" });
});

// ---------- Manage AI Knowledge Base ----------
router.get("/knowledge-base", requireAdminAuth, async (req, res) => {
  const kb = await KnowledgeBase.findAll({ order: [["created_at", "DESC"]] });
  res.json({ knowledgeBase: kb });
});

router.post("/knowledge-base", requireAdminAuth, async (req, res) => {
  const entry = await KnowledgeBase.create(req.body);
  res.status(201).json({ entry });
});

router.delete("/knowledge-base/:id", requireAdminAuth, async (req, res) => {
  await KnowledgeBase.destroy({ where: { kb_id: req.params.id } });
  res.json({ message: "Knowledge base entry removed" });
});

// ---------- All Q&A (for admin review) ----------
router.get("/questions", requireAdminAuth, async (req, res) => {
  const questions = await Question.findAll({
    include: [{ model: Answer }, { model: Student, attributes: ["name", "gmail"] }],
    order: [["created_at", "DESC"]],
    limit: 100,
  });
  res.json({ questions });
});

module.exports = router;
