import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: '', trim: true },
    service: { type: String, required: true, trim: true },
    budget: { type: String, default: '', trim: true },
    timeline: { type: String, default: '', trim: true },
    details: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'quoted', 'archived'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Quote', quoteSchema);