import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, default: '' },
  
  // Media payload
  mediaUrl: { type: String, default: '' },
  mediaType: { type: String, enum: ['IMAGE', 'VIDEO', 'TEXT'], default: 'TEXT' },
  isReel: { type: Boolean, default: false },

  // Stats
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },

}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
export default Post;
