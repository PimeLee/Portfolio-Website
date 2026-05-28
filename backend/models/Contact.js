import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['email', 'phone', 'location', 'social'],
    required: true
  },
  label: {
    type: String,
    required: true,
    trim: true
  },
  value: {
    type: String,
    required: true,
    trim: true
  },
  icon: {
    type: String,
    required: true
  },
  url: {
    type: String,
    trim: true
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

export default mongoose.model('Contact', contactSchema);



