require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const passport = require("./config/passport");
const { connectDB } = require("./config/db");

const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const studentRoutes = require("./routes/students");
const universityRoutes = require("./routes/universities");
const scholarshipRoutes = require("./routes/scholarships");
const adminRoutes = require("./routes/admin");

const app = express();

// ---------- Global middleware ----------
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(passport.initialize());

// Basic rate limiting for the chatbot to avoid abuse
const chatLimiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
app.use("/api/chat", chatLimiter);

// ---------- Routes ----------
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "Smart Student Counselling System API" }));
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/admin", adminRoutes);

// ---------- 404 ----------
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// ---------- Error handler ----------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`🚀 SSC backend running on http://localhost:${PORT}`));
})();
