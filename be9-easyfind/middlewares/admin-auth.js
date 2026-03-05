// middleware/admin-auth.js
const jwt = require("jsonwebtoken");

const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(",") || [];

const DEMO_ADMIN = {
  email: "admin.demo@vnrvjiet.in",
  name: "Demo Admin",
  role: "admin",
};

module.exports = function (req, res, next) {
  // ─── DEMO MODE: Bypass all admin auth ────────────────────────────────────
  if (process.env.DEMO_MODE === "true") {
    let token = req.cookies?.userToken || null;
    if (token) {
      try {
        req.admin = jwt.verify(token, process.env.AUTH_JWT_SECRET);
      } catch {
        req.admin = DEMO_ADMIN;
      }
    } else {
      req.admin = DEMO_ADMIN;
    }
    return next();
  }

  // ─── PRODUCTION: Standard admin JWT verification ──────────────────────────
  let token = req.cookies?.userToken || null;
  if (!token) {
    const authHeader = req.header("Authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }
  if (!token)
    return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    const decoded = jwt.verify(token, process.env.AUTH_JWT_SECRET);
    console.log("✅ Decoded admin data:", decoded);

    const email = decoded.email;
    if (!email || !ADMIN_EMAILS.includes(email)) {
      return res.status(403).json({ msg: "Forbidden: Email not authorized" });
    }

    req.admin = decoded;
    next();
  } catch (err) {
    console.error("❌ Token verification failed:", err.message);
    res.status(401).json({ msg: "Token is not valid" });
  }
};
