import express from 'express';
import Testimonial from '../models/Testimonial.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public: approved testimonials only
router.get('/', async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ approved: true }).sort({
      featured: -1,
      createdAt: -1,
    });
    res.json({ testimonials });
  } catch (err) {
    next(err);
  }
});

// Public: submit a testimonial (pending admin approval)
router.post('/', async (req, res, next) => {
  try {
    const { name, role, company, quote, rating, avatarUrl } = req.body;
    if (!name?.trim() || !quote?.trim()) {
      return res.status(400).json({ message: 'Name and quote are required.' });
    }

    const testimonial = await Testimonial.create({
      name: name.trim(),
      role: role?.trim() || '',
      company: company?.trim() || '',
      quote: quote.trim(),
      rating: rating ? Math.min(5, Math.max(1, Number(rating))) : 5,
      avatarUrl: avatarUrl?.trim() || '',
      approved: false,
    });

    res.status(201).json({ testimonial });
  } catch (err) {
    next(err);
  }
});

// Admin: list all (approved + pending)
router.get('/all', requireAuth, requireRole('admin'), async (_req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json({ testimonials });
  } catch (err) {
    next(err);
  }
});

// Admin: approve/reject or toggle featured
router.patch('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const updates = {};
    if (typeof req.body.approved === 'boolean') updates.approved = req.body.approved;
    if (typeof req.body.featured === 'boolean') updates.featured = req.body.featured;

    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found.' });

    res.json({ testimonial });
  } catch (err) {
    next(err);
  }
});

// Admin: delete
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Testimonial not found.' });

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;