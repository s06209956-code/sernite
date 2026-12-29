import express from 'express';
import Blog from '../models/blog.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

function toSlug(value = '') {
  return value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

// Public: list published blogs (or ?all=1 for admin)
router.get('/', async (req, res, next) => {
  try {
    const includeAll = req.query.all === '1';
    const filter = includeAll ? {} : { published: true };
    const blogs = await Blog.find(filter)
      .populate('author', 'name role')
      .sort({ createdAt: -1 });
    res.json({ blogs });
  } catch (err) {
    next(err);
  }
});

// Public: single blog by slug or ObjectId
router.get('/:slugOrId', async (req, res, next) => {
  try {
    const { slugOrId } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);
    const query = isObjectId ? { _id: slugOrId } : { slug: slugOrId.toLowerCase() };

    const blog = await Blog.findOne(query).populate('author', 'name role');
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    res.json({ blog });
  } catch (err) {
    next(err);
  }
});

// Admin: create blog
router.post('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const { title, slug, excerpt, content, coverImage, tags, published } = req.body;
    if (!title?.trim() || !excerpt?.trim() || !content?.trim()) {
      return res.status(400).json({ message: 'Title, excerpt, and content are required.' });
    }

    const finalSlug = toSlug(slug || title);
    if (!finalSlug) {
      return res.status(400).json({ message: 'Valid slug or title is required.' });
    }

    const blog = await Blog.create({
      title: title.trim(),
      slug: finalSlug,
      excerpt: excerpt.trim(),
      content,
      coverImage: coverImage?.trim() || '',
      tags: normalizeTags(tags),
      published: typeof published === 'boolean' ? published : true,
      author: req.user?._id,
    });

    res.status(201).json({ blog });
  } catch (err) {
    next(err);
  }
});

// Admin: update blog
router.put('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.title !== undefined) updates.title = String(updates.title).trim();
    if (updates.excerpt !== undefined) updates.excerpt = String(updates.excerpt).trim();
    if (updates.coverImage !== undefined) updates.coverImage = String(updates.coverImage).trim();
    if (updates.tags !== undefined) updates.tags = normalizeTags(updates.tags);
    if (updates.slug !== undefined) {
      updates.slug = toSlug(updates.slug || updates.title || '');
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }

    res.json({ blog });
  } catch (err) {
    next(err);
  }
});

// Admin: delete blog
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const deleted = await Blog.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;