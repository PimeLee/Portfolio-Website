import express from 'express';
import { body, validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all contact info (public)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ message: 'Error fetching contact information' });
  }
});

// Get contacts by type (public)
router.get('/type/:type', async (req, res) => {
  try {
    const contacts = await Contact.find({ 
      type: req.params.type, 
      isActive: true 
    }).sort({ order: 1, createdAt: -1 });
    
    res.json(contacts);
  } catch (error) {
    console.error('Get contacts by type error:', error);
    res.status(500).json({ message: 'Error fetching contact information' });
  }
});

// Get single contact (public)
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findOne({ 
      _id: req.params.id, 
      isActive: true 
    });
    
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    
    res.json(contact);
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({ message: 'Error fetching contact' });
  }
});

// Create contact (admin only)
router.post('/', authenticateToken, requireAdmin, [
  body('type').isIn(['email', 'phone', 'location', 'social']).withMessage('Invalid type'),
  body('label').trim().notEmpty().withMessage('Label is required'),
  body('value').trim().notEmpty().withMessage('Value is required'),
  body('icon').trim().notEmpty().withMessage('Icon is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const contact = new Contact(req.body);
    await contact.save();
    
    res.status(201).json({
      message: 'Contact created successfully',
      contact
    });
  } catch (error) {
    console.error('Create contact error:', error);
    res.status(500).json({ message: 'Error creating contact' });
  }
});

// Update contact (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('type').optional().isIn(['email', 'phone', 'location', 'social']),
  body('label').optional().trim().notEmpty(),
  body('value').optional().trim().notEmpty(),
  body('icon').optional().trim().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.json({
      message: 'Contact updated successfully',
      contact
    });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ message: 'Error updating contact' });
  }
});

// Delete contact (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ message: 'Error deleting contact' });
  }
});

export default router;



