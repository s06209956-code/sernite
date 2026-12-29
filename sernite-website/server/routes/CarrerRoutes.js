import express from 'express';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public: open jobs
router.get('/jobs', async (_req, res, next) => {
  try {
    const jobs = await Job.find({ isOpen: true }).sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (err) {
    next(err);
  }
});

// Public: apply for a job
router.post('/jobs/:id/apply', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job || !job.isOpen) {
      return res.status(404).json({ message: 'Job posting not found or closed.' });
    }

    const { applicantName, email, portfolioUrl, resumeUrl, coverNote } = req.body;
    if (!applicantName?.trim() || !email?.trim()) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    const application = await Application.create({
      jobId: job._id,
      applicantName: applicantName.trim(),
      email: email.trim(),
      portfolioUrl: portfolioUrl?.trim() || '',
      resumeUrl: resumeUrl?.trim() || '',
      coverNote: coverNote?.trim() || '',
    });

    res.status(201).json({ application });
  } catch (err) {
    next(err);
  }
});

// Admin: create job
router.post('/jobs', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({ job });
  } catch (err) {
    next(err);
  }
});

// Admin: update/close job
router.patch('/jobs/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    res.json({ job });
  } catch (err) {
    next(err);
  }
});

// Admin: list applications
router.get('/applications', requireAuth, requireRole('admin'), async (_req, res, next) => {
  try {
    const applications = await Application.find()
      .populate('jobId', 'title department')
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) {
    next(err);
  }
});

export default router;