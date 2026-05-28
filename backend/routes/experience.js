import express from 'express';
import { body, validationResult } from 'express-validator';
import Experience from '../models/Experience.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all experiences (public)
router.get('/', async (req, res) => {
  try {
    const experiences = await Experience.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    console.error('Get experiences error:', error);
    res.status(500).json({ message: 'Error fetching experiences' });
  }
});

// Get single experience (public)
router.get('/:id', async (req, res) => {
  try {
    const experience = await Experience.findOne({ 
      _id: req.params.id, 
      isActive: true 
    });
    
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    
    res.json(experience);
  } catch (error) {
    console.error('Get experience error:', error);
    res.status(500).json({ message: 'Error fetching experience' });
  }
});

// Create experience (admin only)
router.post('/', authenticateToken, requireAdmin, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('period').trim().notEmpty().withMessage('Period is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('technologies').optional().isArray(),
  body('current').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const experience = new Experience(req.body);
    await experience.save();
    
    res.status(201).json({
      message: 'Experience created successfully',
      experience
    });
  } catch (error) {
    console.error('Create experience error:', error);
    res.status(500).json({ message: 'Error creating experience' });
  }
});

// Update experience (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('title').optional().trim().notEmpty(),
  body('company').optional().trim().notEmpty(),
  body('period').optional().trim().notEmpty(),
  body('description').optional().trim().notEmpty(),
  body('technologies').optional().isArray(),
  body('current').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    res.json({
      message: 'Experience updated successfully',
      experience
    });
  } catch (error) {
    console.error('Update experience error:', error);
    res.status(500).json({ message: 'Error updating experience' });
  }
});

// Delete experience (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Delete experience error:', error);
    res.status(500).json({ message: 'Error deleting experience' });
  }
});

export default router;



