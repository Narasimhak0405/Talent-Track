import Link from 'next/link';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

export default function Feed() {
  return (
    <div className="min-h-screen pt-24 px-4 max-w-3xl mx-auto pb-20">
      
      {/* Create Post */}
      <div className="glass-panel border border-white/10 rounded-2xl p-4 mb-8">
        <div className="flex gap-4">
          <img src="https://i.pravatar.cc/150?u=me" alt="You" className="w-12 h-12 rounded-full" />
          <textarea 
            placeholder="Share a performance, update, or achievement..." 
            className="w-full bg-transparent resize-none outline-none text-white placeholder:text-gray-500 pt-3"
            rows={2}
          />
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
          <div className="flex gap-2">
            <button className="text-sm font-medium text-gray-400 hover:text-brand-cyan transition flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5">
              📷 Media
            </button>
            <button className="text-sm font-medium text-gray-400 hover:text-brand-purple transition flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5">
              🏆 Achievement
            </button>
          </div>
          <button className="bg-white text-black font-bold px-6 py-1.5 rounded-full hover:bg-gray-200 transition">
            Post
          </button>
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
        {[1, 2, 3].map(post => (
          <div key={post} className="glass-panel border border-white/10 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-3 items-center">
                <img src={`https://i.pravatar.cc/150?u=${post}`} alt="Avatar" className="w-12 h-12 rounded-full" />
                <div>
                  <h4 className="font-bold flex items-center gap-2">
                    {['Elena Rostova', 'Marcus Doe', 'David Kim'][post - 1]}
                    <span className="bg-brand-cyan/20 text-brand-cyan text-[10px] px-2 py-0.5 rounded-full border border-brand-cyan/30">Pro</span>
                  </h4>
                  <p className="text-xs text-gray-400">2 hours ago</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-white"><MoreHorizontal className="w-5 h-5" /></button>
            </div>
            
            <p className="mb-4 text-gray-200">
              {post === 1 && "Just finished this new digital piece! Exploring some neon cyberpunk aesthetics mixed with traditional motifs. What do you think? 🎨✨"}
              {post === 2 && "Testing some new material at the Comedy Cellar tonight. If you're in NY, come through!! 🎤🔥"}
              {post === 3 && "New choreography drop! Dancing to the latest afrobeat mix. Full concept video link in my portfolio. 🕺🏾💫"}
            </p>
            
            {/* Visual Media Placeholder (Glass card) */}
            <div className="w-full h-80 bg-surface-hover rounded-xl mb-4 border border-white/5 relative overflow-hidden group flex items-center justify-center cursor-pointer">
              <span className="text-gray-500 group-hover:scale-110 transition-transform">{post === 2 ? 'No Media' : 'Click to View Media'}</span>
            </div>

            <div className="flex items-center gap-6 pt-2 border-t border-white/5">
              <button className="flex items-center gap-2 text-gray-400 hover:text-brand-pink transition">
                <Heart className="w-5 h-5" /> <span className="text-sm">{(post * 142).toLocaleString()}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-white transition">
                <MessageCircle className="w-5 h-5" /> <span className="text-sm">{post * 12}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-white transition ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
