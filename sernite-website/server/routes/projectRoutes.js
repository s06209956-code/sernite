import express from 'express';
import Project from '../models/project.js';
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

function normalizeTechStack(techStack) {
  if (Array.isArray(techStack)) {
    return techStack.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof techStack === 'string') {
    return techStack
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

// Public: list published projects (or ?all=1 for admin)
router.get('/', async (req, res, next) => {
  try {
    const includeAll = req.query.all === '1';
    const filter = includeAll ? {} : { published: true };
    const projects = await Project.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ projects });
  } catch (err) {
    next(err);
  }
});

// Public: single project by slug or ObjectId
router.get('/:slugOrId', async (req, res, next) => {
  try {
    const { slugOrId } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);
    const query = isObjectId ? { _id: slugOrId } : { slug: slugOrId.toLowerCase() };

    const project = await Project.findOne(query);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    res.json({ project });
  } catch (err) {
    next(err);
  }
});

// Admin: create project
router.post('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const {
      title,
      slug,
      summary,
      description,
      techStack,
      imageUrl,
      liveUrl,
      repoUrl,
      featured,
      published,
    } = req.body;

    if (!title?.trim() || !summary?.trim()) {
      return res.status(400).json({ message: 'Title and summary are required.' });
    }

    const finalSlug = toSlug(slug || title);
    if (!finalSlug) {
      return res.status(400).json({ message: 'Valid slug or title is required.' });
    }

    const project = await Project.create({
      title: title.trim(),
      slug: finalSlug,
      summary: summary.trim(),
      description: description || '',
      techStack: normalizeTechStack(techStack),
      imageUrl: imageUrl?.trim() || '',
      liveUrl: liveUrl?.trim() || '',
      repoUrl: repoUrl?.trim() || '',
      featured: Boolean(featured),
      published: typeof published === 'boolean' ? published : true,
    });

    res.status(201).json({ project });
  } catch (err) {
    next(err);
  }
});

// Admin: update project
router.put('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.title !== undefined) updates.title = String(updates.title).trim();
    if (updates.summary !== undefined) updates.summary = String(updates.summary).trim();
    if (updates.imageUrl !== undefined) updates.imageUrl = String(updates.imageUrl).trim();
    if (updates.liveUrl !== undefined) updates.liveUrl = String(updates.liveUrl).trim();
    if (updates.repoUrl !== undefined) updates.repoUrl = String(updates.repoUrl).trim();
    if (updates.techStack !== undefined) {
      updates.techStack = normalizeTechStack(updates.techStack);
    }
    if (updates.slug !== undefined) {
      updates.slug = toSlug(updates.slug || updates.title || '');
    }

    const project = await Project.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    res.json({ project });
  } catch (err) {
    next(err);
  }
});

// Admin: delete project
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;