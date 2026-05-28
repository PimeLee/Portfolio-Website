import express from 'express';
import { body, validationResult } from 'express-validator';
import About from '../models/About.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all about content (public)
router.get('/', async (req, res) => {
  try {
    const aboutContent = await About.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 });
    res.json(aboutContent);
  } catch (error) {
    console.error('Get about content error:', error);
    res.status(500).json({ message: 'Error fetching about content' });
  }
});

// Get about content by type (public)
router.get('/type/:type', async (req, res) => {
  try {
    const aboutContent = await About.find({ 
      type: req.params.type, 
      isActive: true 
    }).sort({ order: 1, createdAt: -1 });
    
    res.json(aboutContent);
  } catch (error) {
    console.error('Get about content by type error:', error);
    res.status(500).json({ message: 'Error fetching about content' });
  }
});

// Get single about item (public)
router.get('/:id', async (req, res) => {
  try {
    const aboutItem = await About.findOne({ 
      _id: req.params.id, 
      isActive: true 
    });
    
    if (!aboutItem) {
      return res.status(404).json({ message: 'About item not found' });
    }
    
    res.json(aboutItem);
  } catch (error) {
    console.error('Get about item error:', error);
    res.status(500).json({ message: 'Error fetching about item' });
  }
});

// Create about content (admin only)
router.post('/', authenticateToken, requireAdmin, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('type').isIn(['story', 'skills', 'education', 'certifications']).withMessage('Invalid type'),
  body('skills').optional().isArray(),
  body('qualifications').optional().isArray(),
  body('certifications').optional().isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const aboutItem = new About(req.body);
    await aboutItem.save();
    
    res.status(201).json({
      message: 'About content created successfully',
      aboutItem
    });
  } catch (error) {
    console.error('Create about content error:', error);
    res.status(500).json({ message: 'Error creating about content' });
  }
});

// Update about content (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('title').optional().trim().notEmpty(),
  body('content').optional().trim().notEmpty(),
  body('type').optional().isIn(['story', 'skills', 'education', 'certifications']),
  body('skills').optional().isArray(),
  body('qualifications').optional().isArray(),
  body('certifications').optional().isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const aboutItem = await About.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!aboutItem) {
      return res.status(404).json({ message: 'About item not found' });
    }

    res.json({
      message: 'About content updated successfully',
      aboutItem
    });
  } catch (error) {
    console.error('Update about content error:', error);
    res.status(500).json({ message: 'Error updating about content' });
  }
});

// Delete about content (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const aboutItem = await About.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!aboutItem) {
      return res.status(404).json({ message: 'About item not found' });
    }

    res.json({ message: 'About content deleted successfully' });
  } catch (error) {
    console.error('Delete about content error:', error);
    res.status(500).json({ message: 'Error deleting about content' });
  }
});

export default router;



