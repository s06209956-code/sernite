import express from 'express';
import Quote from '../models/quote.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', async (req, res) => {
  try {
    const { name, email, phone = '', service, budget = '', timeline = '', details } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanService = String(service || '').trim();
    const cleanDetails = String(details || '').trim();

    if (!cleanName || !cleanEmail || !cleanService || !cleanDetails) {
      return res.status(400).json({ message: 'Name, email, service, and project details are required.' });
    }
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const created = await Quote.create({
      name: cleanName,
      email: cleanEmail,
      phone: String(phone).trim(),
      service: cleanService,
      budget: String(budget).trim(),
      timeline: String(timeline).trim(),
      details: cleanDetails,
    });

    return res.status(201).json({ message: 'Quote request submitted.', id: created._id });
  } catch (err) {
    console.error('[POST /api/quotes] ERROR:', err);
    return res.status(500).json({ message: err.message || 'Failed to save quote request.' });
  }
});

router.get('/', protect, authorize('admin'), async (_req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    return res.json(quotes);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch quotes.' });
  }
});

router.patch('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'reviewed', 'quoted', 'archived'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }
    const updated = await Quote.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Quote not found.' });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: 'Invalid quote ID.' });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const deleted = await Quote.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Quote not found.' });
    return res.json({ message: 'Quote deleted.', id: deleted._id });
  } catch (err) {
    return res.status(400).json({ message: 'Invalid quote ID.' });
  }
});

export default router;