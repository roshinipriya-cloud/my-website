import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ADMIN_FILE = path.join(__dirname, 'data', 'admin.json');
const JWT_SECRET = process.env.JWT_SECRET || 'roshinipriya-secure-portfolio-jwt-secret-key-2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME_MS = 15 * 60 * 1000; // 15 minutes lockout

// In-memory lockout and rate limiting tracker
const loginAttempts = new Map();
// Set of revoked tokens (for explicit logout)
const revokedTokens = new Set();

// Clean up expired revoked tokens and attempt records periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, data] of loginAttempts.entries()) {
    if (data.lockedUntil && data.lockedUntil < now) {
      loginAttempts.delete(key);
    } else if (now - data.lastAttempt > LOCKOUT_TIME_MS * 2) {
      loginAttempts.delete(key);
    }
  }
}, 60000);

// Initialize admin store
export async function initializeAdmin() {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(ADMIN_FILE)) {
    const defaultUsername = process.env.ADMIN_USERNAME || 'roshinipriya';
    const defaultPassword = process.env.ADMIN_PASSWORD || 'Roshini@2026';
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(defaultPassword, salt);

    const adminData = {
      username: defaultUsername,
      passwordHash,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    fs.writeFileSync(ADMIN_FILE, JSON.stringify(adminData, null, 2), 'utf8');
    console.log(`[AUTH] Initialized admin user "${defaultUsername}" with hashed password.`);
  }
}

export function getAdmin() {
  if (!fs.existsSync(ADMIN_FILE)) return null;
  try {
    const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[AUTH] Failed to read admin file:', err);
    return null;
  }
}

export function checkLockout(identifier) {
  const record = loginAttempts.get(identifier);
  if (!record) return { isLocked: false, remainingAttempts: MAX_ATTEMPTS };

  const now = Date.now();
  if (record.lockedUntil && record.lockedUntil > now) {
    const remainingSeconds = Math.ceil((record.lockedUntil - now) / 1000);
    return {
      isLocked: true,
      remainingSeconds,
      retryAfterSeconds: remainingSeconds,
      remainingMinutes: Math.ceil(remainingSeconds / 60)
    };
  }

  if (record.lockedUntil && record.lockedUntil <= now) {
    loginAttempts.delete(identifier);
    return { isLocked: false, remainingAttempts: MAX_ATTEMPTS };
  }

  const remaining = Math.max(0, MAX_ATTEMPTS - record.count);
  return { isLocked: false, remainingAttempts: remaining };
}

export function recordFailedAttempt(identifier) {
  const now = Date.now();
  const record = loginAttempts.get(identifier) || { count: 0, lastAttempt: now };
  record.count += 1;
  record.lastAttempt = now;

  if (record.count >= MAX_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_TIME_MS;
    loginAttempts.set(identifier, record);
    return {
      locked: true,
      retryAfterSeconds: Math.ceil(LOCKOUT_TIME_MS / 1000),
      retryAfterMinutes: Math.ceil(LOCKOUT_TIME_MS / 60000)
    };
  }

  loginAttempts.set(identifier, record);
  return {
    locked: false,
    remainingAttempts: MAX_ATTEMPTS - record.count
  };
}

export function resetAttempts(identifier) {
  loginAttempts.delete(identifier);
}

export async function verifyCredentials(username, password) {
  const admin = getAdmin();
  if (!admin) return false;
  if (admin.username !== username) return false;
  return await bcrypt.compare(password, admin.passwordHash);
}

export function generateToken(username) {
  return jwt.sign(
    {
      username,
      role: 'admin',
      iat: Math.floor(Date.now() / 1000)
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

export function revokeToken(token) {
  if (token) revokedTokens.add(token);
}

export async function changePassword(currentPassword, newPassword) {
  const admin = getAdmin();
  if (!admin) throw new Error('Admin not configured');

  const isValid = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!isValid) {
    throw new Error('Current password is incorrect');
  }

  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters');
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(newPassword, salt);

  admin.passwordHash = passwordHash;
  admin.updatedAt = new Date().toISOString();

  fs.writeFileSync(ADMIN_FILE, JSON.stringify(admin, null, 2), 'utf8');
  return true;
}

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  if (revokedTokens.has(token)) {
    return res.status(401).json({ error: 'Token has been revoked. Please log in again.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    req.token = token;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Session expired. Please log in again.', expired: true });
    }
    return res.status(401).json({ error: 'Invalid authentication token.' });
  }
}
