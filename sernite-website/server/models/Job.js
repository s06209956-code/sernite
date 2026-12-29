import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    department: { type: String, default: 'Engineering', trim: true },
    location: { type: String, default: 'Remote', trim: true },
    type: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'],
      default: 'Full-time',
    },
    summary: { type: String, required: true, trim: true },
    requirements: [{ type: String, trim: true }],
    isOpen: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Job', jobSchema);