const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Step 1: kick off Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));

// Step 2: Google redirects here after consent
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${process.env.CLIENT_URL}/login?error=1` }),
  (req, res) => {
    const student = req.user;
    const token = jwt.sign(
      { student_id: student.student_id, name: student.name, gmail: student.gmail, avatar_url: student.avatar_url },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
    res.cookie("ssc_token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  }
);

// Get currently logged-in student (used by frontend to check session)
router.get("/me", (req, res) => {
  const token = req.cookies?.ssc_token;
  if (!token) return res.status(401).json({ error: "Not logged in" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ student: decoded });
  } catch {
    res.status(401).json({ error: "Session expired" });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("ssc_token");
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
