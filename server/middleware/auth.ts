import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import crypto from "crypto";

// Admin credentials and the JWT signing secret come from the environment.
// See .env.example: ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET.
const COOKIE_NAME = "adminToken";
const SESSION_MS = 24 * 60 * 60 * 1000; // 24 hours

function getAuthConfig() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.JWT_SECRET;
  if (!username || !password || !secret) return null;
  return { username, password, secret };
}

// Constant-time string comparison (hashing first makes lengths equal).
function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function isAuthenticated(req: Request): boolean {
  const config = getAuthConfig();
  const token = req.cookies?.[COOKIE_NAME];
  if (!config || !token) return false;
  try {
    jwt.verify(token, config.secret);
    return true;
  } catch {
    return false;
  }
}

// Login handler
export const adminLogin = async (req: Request, res: Response) => {
  const config = getAuthConfig();
  if (!config) {
    return res.status(503).json({
      success: false,
      message: "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and JWT_SECRET.",
    });
  }

  const { username, password } = req.body ?? {};
  if (
    typeof username === "string" &&
    typeof password === "string" &&
    safeEqual(username, config.username) &&
    safeEqual(password, config.password)
  ) {
    const token = jwt.sign({ username }, config.secret, { expiresIn: "24h" });

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: SESSION_MS,
    });

    return res.json({ success: true, message: "Login successful" });
  }

  return res.status(401).json({ success: false, message: "Invalid credentials" });
};

// Logout handler
export const adminLogout = async (_req: Request, res: Response) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  return res.json({ success: true, message: "Logout successful" });
};

// Authentication middleware for protected admin endpoints
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

// Check auth status
export const checkAuth = async (req: Request, res: Response) => {
  return res.json({ authenticated: isAuthenticated(req) });
};
