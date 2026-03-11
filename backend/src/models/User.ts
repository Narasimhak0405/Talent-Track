import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // optional for OAuth users
  googleId: { type: String },
  role: { type: String, enum: ['TALENT', 'ORGANIZER', 'RECRUITER', 'ADMIN'], default: 'TALENT' },
  
  // Profile Info
  profilePhoto: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  bio: { type: String, default: '' },
  location: { type: String, default: '' },
  
  // Talent-specific arrays
  skillTags: [{ type: String }],
  talentCategories: [{ type: String }],
  portfolioVideos: [{ type: String }],
  portfolioImages: [{ type: String }],
  achievements: [{ title: String, description: String, date: Date, mediaUrl: String }],
  
  // Metrics/Stats
  followerCount: { type: Number, default: 0 },
  followingCount: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },

}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
