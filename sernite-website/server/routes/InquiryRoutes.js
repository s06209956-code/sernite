import express from 'express';
import Inquiry from '../models/Inquiry.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public: Contact & Quote submissions
router.post('/', async (req, res, next) => {
  try {
    const { type, name, email, phone, company, service, budget, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    const inquiry = await Inquiry.create({
      type: type === 'quote' ? 'quote' : 'contact',
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || '',
      company: company?.trim() || '',
      service: service?.trim() || '',
      budget: budget?.trim() || '',
      message: message.trim(),
    });

    res.status(201).json({ inquiry });
  } catch (err) {
    next(err);
  }
});

// Admin: List with optional ?type= & ?status=
router.get('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.status) filter.status = req.query.status;

    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
    res.json({ inquiries });
  } catch (err) {
    next(err);
  }
});

// Admin: Update status
router.patch('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const allowed = ['new', 'in-review', 'quoted', 'closed'];
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found.' });

    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
});

// Admin: Delete inquiry
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Inquiry not found.' });

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;