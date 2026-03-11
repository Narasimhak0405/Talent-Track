import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  talent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  
  portfolioLink: { type: String, required: true },
  message: { type: String, default: '' },
  
  status: { type: String, enum: ['PENDING', 'ACCEPTED', 'REJECTED'], default: 'PENDING' }

}, { timestamps: true });

const Application = mongoose.model('Application', applicationSchema);
export default Application;
