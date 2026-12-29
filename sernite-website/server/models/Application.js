import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    applicantName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    portfolioUrl: { type: String, default: '', trim: true },
    resumeUrl: { type: String, default: '', trim: true },
    coverNote: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['received', 'shortlisted', 'rejected'],
      default: 'received',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Application', applicationSchema);