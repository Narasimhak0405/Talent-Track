import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  type: { type: String, enum: ['EVENT_INVITE', 'APPLICATION_UPDATE', 'NEW_MESSAGE', 'PROFILE_VIEW', 'NEW_FOLLOWER', 'SYSTEM'], required: true },
  message: { type: String, required: true },
  link: { type: String }, // optional link to navigate to
  
  isRead: { type: Boolean, default: false }

}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
