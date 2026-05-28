import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  technologies: [{
    type: String,
    trim: true
  }],
  github: {
    type: String,
    trim: true
  },
  live: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['frontend', 'fullstack', 'mobile', 'backend'],
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Project', projectSchema);

