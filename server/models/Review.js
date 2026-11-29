import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  avatar: { type: String, enum: ['male', 'female', 'neutral'], default: 'neutral' },
  text: { type: String, required: true, trim: true, maxlength: 1000 },
  source: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model('Review', reviewSchema);
