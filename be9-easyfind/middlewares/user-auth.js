const jwt = require("jsonwebtoken");

// Demo user injected when no real token is available in DEMO_MODE
const DEMO_USER = {
  name: "Demo Student",
  email: "student.demo@vnrvjiet.in",
  role: "student",
};

function extractTokenFromCookies(req) {
  const token = req.cookies?.userToken;
  return token || null;
}

const auth = (req, res, next) => {
  // ─── DEMO MODE: Bypass all auth ───────────────────────────────────────────
  if (process.env.DEMO_MODE === "true") {
    // Try to decode the cookie if present (so we get the real demo user role/name)
    const token = extractTokenFromCookies(req);
    if (token) {
      try {
        req.user = jwt.verify(token, process.env.AUTH_JWT_SECRET);
      } catch {
        req.user = DEMO_USER;
      }
    } else {
      // No cookie at all? Use default demo user so the request still succeeds
      req.user = DEMO_USER;
    }
    return next();
  }

  // ─── PRODUCTION: Standard JWT verification ────────────────────────────────
  let token = extractTokenFromCookies(req);

  // Fallback to Authorization header
  if (!token) {
    const authHeader = req.headers.authorization || req.header("Authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.AUTH_JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("❌ Invalid token:", err.message);
    res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

module.exports = auth;
