import express from 'express';
import mongoose from 'mongoose';
import Contact from '../models/contact.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_STATUSES = ['new', 'read', 'archived'];

router.post('/', async (req, res) => {
  try {
    const { name, email, phone = '', subject = '', message } = req.body || {};

    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = String(phone || '').trim();
    const cleanSubject = String(subject || '').trim();
    const cleanMessage = String(message || '').trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const created = await Contact.create(
      [
        {
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: cleanSubject,
          message: cleanMessage,
          status: 'new',
        },
      ],
      { maxTimeMS: 5000 }
    );

    return res.status(201).json({
      message: 'Inquiry stored successfully.',
      id: created[0]._id,
    });
  } catch (err) {
    console.error('[POST /api/contacts] ERROR:', err);
    return res.status(500).json({ message: err.message || 'Database write failed.' });
  }
});

router.get('/', protect, authorize('admin'), async (_req, res) => {
  try {
    const inquiries = await Contact.find().sort({ createdAt: -1 }).lean().maxTimeMS(5000);
    return res.json(inquiries);
  } catch (err) {
    console.error('[GET /api/contacts] ERROR:', err);
    return res.status(500).json({ message: err.message || 'Failed to fetch inquiries.' });
  }
});

router.patch('/:id', protect, authorize('admin'), async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid inquiry ID.' });
  }

  const { status } = req.body || {};
  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value.' });
  }

  try {
    const updated = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    return res.json(updated);
  } catch (err) {
    console.error('[PATCH /api/contacts/:id] ERROR:', err);
    return res.status(500).json({ message: err.message || 'Failed to update inquiry.' });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid inquiry ID.' });
  }

  try {
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    return res.json({ message: 'Inquiry deleted.', id: deleted._id });
  } catch (err) {
    console.error('[DELETE /api/contacts/:id] ERROR:', err);
    return res.status(500).json({ message: err.message || 'Failed to delete inquiry.' });
  }
});

export default router;