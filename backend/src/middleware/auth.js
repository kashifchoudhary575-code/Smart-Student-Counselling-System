const jwt = require("jsonwebtoken");

// Verifies the JWT issued after Google login and attaches the student payload to req.student
function requireStudentAuth(req, res, next) {
  const token = req.cookies?.ssc_token || req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Not authenticated. Please login with Google." });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.student = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Session expired. Please login again." });
  }
}

// Verifies the JWT issued after admin login
function requireAdminAuth(req, res, next) {
  const token = req.cookies?.ssc_admin_token || req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Admin authentication required." });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin" && decoded.role !== "super-admin") {
      return res.status(403).json({ error: "Not authorized." });
    }
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Admin session expired. Please login again." });
  }
}

module.exports = { requireStudentAuth, requireAdminAuth };
