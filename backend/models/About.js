import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['story', 'skills', 'education', 'certifications'],
    required: true
  },
  skills: [{
    name: String,
    level: Number,
    icon: String
  }],
  qualifications: [{
    degree: String,
    institution: String,
    period: String,
    details: String
  }],
  certifications: [String],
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

export default mongoose.model('About', aboutSchema);



