import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  content: { type: String },
  mediaUrl: { type: String }, // support for image/voice sharing
  mediaType: { type: String, enum: ['TEXT', 'IMAGE', 'VOICE', 'PORTFOLIO'], default: 'TEXT' },
  
  isRead: { type: Boolean, default: false }

}, { timestamps: true });

const Message = mongoose.model('Message', messageSchema);
export default Message;
