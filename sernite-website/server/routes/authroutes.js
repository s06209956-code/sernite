import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function serializeUser(user) {
  return {
    id: user._id || user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (
      !cleanName ||
      !EMAIL_RE.test(cleanEmail) ||
      !password ||
      String(password).length < 6
    ) {
      return res.status(400).json({
        message: 'Name, valid email, and password (min 6 chars) are required.',
      });
    }

    const exists = await User.findOne({ email: cleanEmail });
    if (exists) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const user = await User.create({
      name: cleanName,
      email: cleanEmail,
      password,
      role: 'user',
    });

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: serializeUser(user),
    });
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(409).json({ message: 'Email already registered.' });
    }
    return res.status(500).json({ message: err.message || 'Registration failed.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!EMAIL_RE.test(cleanEmail) || !password) {
      return res.status(400).json({ message: 'Valid email and password are required.' });
    }

    const user = await User.findOne({ email: cleanEmail }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: serializeUser(user),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Login failed.' });
  }
});

router.get('/me', protect, (req, res) => {
  return res.json({ user: serializeUser(req.user) });
});

router.get('/admin-check', protect, authorize('admin'), (req, res) => {
  return res.json({ ok: true, admin: req.user.email });
});

export default router;