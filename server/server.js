import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { defaultPortfolioData } from './portfolioData.js';
import {
  initializeAdmin,
  verifyCredentials,
  generateToken,
  revokeToken,
  authMiddleware,
  changePassword,
  checkLockout,
  recordFailedAttempt,
  resetAttempts
} from './auth.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize portfolio database
function getPortfolioData() {
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(defaultPortfolioData, null, 2), 'utf8');
    return defaultPortfolioData;
  }
  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[DATABASE] Error reading portfolio file, fallback to default:', err);
    return defaultPortfolioData;
  }
}

function savePortfolioData(data) {
  // Atomic file write using temporary file
  const tempFile = `${PORTFOLIO_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempFile, PORTFOLIO_FILE);
  return data;
}

const app = express();

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Helper to get client identifier for rate-limiting
function getClientIdentifier(req) {
  return req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'localhost';
}

// --- PUBLIC PORTFOLIO ENDPOINTS ---

// Get current portfolio content
app.get('/api/portfolio', (req, res) => {
  try {
    const data = getPortfolioData();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve portfolio data' });
  }
});

// Contact message submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and message.' });
  }

  try {
    let messages = [];
    if (fs.existsSync(MESSAGES_FILE)) {
      messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    }
    const newMsg = {
      id: `msg-${Date.now()}`,
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    };
    messages.push(newMsg);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
    res.json({ success: true, message: 'Thank you! Your message has been received.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ error: 'Failed to save contact message.' });
  }
});

// --- AUTHENTICATION ENDPOINTS ---

// Admin Login
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const clientId = `${getClientIdentifier(req)}_${username || 'anon'}`;

  // Check lockout
  const lockoutStatus = checkLockout(clientId);
  if (lockoutStatus.isLocked) {
    return res.status(429).json({
      error: `Too many failed attempts. Login locked. Please try again in ${lockoutStatus.remainingMinutes} minute(s).`,
      locked: true,
      remainingSeconds: lockoutStatus.remainingSeconds,
      retryAfterSeconds: lockoutStatus.retryAfterSeconds
    });
  }

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  try {
    const isValid = await verifyCredentials(username, password);

    if (!isValid) {
      const record = recordFailedAttempt(clientId);
      if (record.locked) {
        return res.status(429).json({
          error: `Too many failed attempts. Login locked for ${record.retryAfterMinutes} minutes.`,
          locked: true,
          retryAfterSeconds: record.retryAfterSeconds
        });
      }
      return res.status(401).json({
        error: `Invalid username or password. ${record.remainingAttempts} attempt(s) remaining.`,
        remainingAttempts: record.remainingAttempts
      });
    }

    // Success: reset attempts
    resetAttempts(clientId);
    const token = generateToken(username);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { username, role: 'admin' }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error during authentication' });
  }
});

// Verify token
app.get('/api/auth/verify', authMiddleware, (req, res) => {
  res.json({
    success: true,
    user: { username: req.user.username, role: req.user.role }
  });
});

// Admin Logout
app.post('/api/auth/logout', authMiddleware, (req, res) => {
  revokeToken(req.token);
  res.json({ success: true, message: 'Logged out successfully' });
});

// Change Password
app.post('/api/auth/change-password', authMiddleware, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current password and new password are required.' });
  }

  try {
    await changePassword(currentPassword, newPassword);
    res.json({ success: true, message: 'Password changed successfully. Please remember your new password.' });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Failed to change password.' });
  }
});

// --- PROTECTED PORTFOLIO MANAGEMENT ENDPOINTS ---

// Save / Update Portfolio Content
app.put('/api/portfolio', authMiddleware, (req, res) => {
  try {
    const updatedData = req.body;
    if (!updatedData || !updatedData.personal) {
      return res.status(400).json({ error: 'Invalid portfolio data payload.' });
    }

    savePortfolioData(updatedData);
    res.json({ success: true, message: 'Portfolio updated successfully!', data: updatedData });
  } catch (err) {
    console.error('Update portfolio error:', err);
    res.status(500).json({ error: 'Failed to save portfolio changes' });
  }
});

// Reset Portfolio to default
app.post('/api/portfolio/reset', authMiddleware, (req, res) => {
  try {
    savePortfolioData(defaultPortfolioData);
    res.json({
      success: true,
      message: 'Portfolio reset to original default state.',
      data: defaultPortfolioData
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reset portfolio data' });
  }
});

// Export Portfolio JSON Backup
app.get('/api/portfolio/export', authMiddleware, (req, res) => {
  try {
    const data = getPortfolioData();
    res.setHeader('Content-Disposition', 'attachment; filename="portfolio-backup.json"');
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(data, null, 2));
  } catch (err) {
    res.status(500).json({ error: 'Failed to export portfolio backup' });
  }
});

// Import Portfolio JSON Backup
app.post('/api/portfolio/import', authMiddleware, (req, res) => {
  try {
    const importedData = req.body;
    if (!importedData || !importedData.personal || !importedData.education || !importedData.skills) {
      return res.status(400).json({ error: 'Invalid portfolio JSON format. Missing required fields.' });
    }

    savePortfolioData(importedData);
    res.json({
      success: true,
      message: 'Portfolio imported successfully from backup.',
      data: importedData
    });
  } catch (err) {
    console.error('Import error:', err);
    res.status(500).json({ error: 'Failed to import portfolio JSON' });
  }
});

// Serve frontend in production
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Start Server
async function startServer() {
  await initializeAdmin();
  getPortfolioData(); // ensures portfolio.json exists
  app.listen(PORT, () => {
    console.log(`[SERVER] Portfolio backend running on http://localhost:${PORT}`);
  });
}

startServer();
