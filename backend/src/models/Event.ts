import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  eventType: { type: String, enum: ['SHOW', 'COMPETITION', 'AUDITION', 'OPEN_STAGE', 'WORKSHOP'], required: true },
  
  location: { type: String, required: true },
  eventDate: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  
  requiredSkills: [{ type: String }],
  coverImage: { type: String },

  // Tracking applications
  applicationsCount: { type: Number, default: 0 },
  status: { type: String, enum: ['OPEN', 'CLOSED', 'CANCELLED'], default: 'OPEN' }

}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);
export default Event;
