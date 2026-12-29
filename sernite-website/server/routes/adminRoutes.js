import express from 'express';
import User from '../models/user.js';
import Contact from '../models/contact.js';
import Quote from '../models/quote.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, authorize('admin'), async (_req, res) => {
  try {
    const [
      users,
      inquiries,
      newInquiries,
      readInquiries,
      archivedInquiries,
      quotes,
    ] = await Promise.all([
      User.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Contact.countDocuments({ status: 'read' }),
      Contact.countDocuments({ status: 'archived' }),
      Quote.countDocuments(),
    ]);

    return res.json({
      users,
      inquiries: {
        total: inquiries,
        new: newInquiries,
        read: readInquiries,
        archived: archivedInquiries,
      },
      quotes,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load admin stats' });
  }
});

export default router;