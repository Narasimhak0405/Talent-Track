"use client";
import { useState } from 'react';
import { Heart, MessageCircle, Share2, Music } from 'lucide-react';

export default function Reels() {
  const [currentReel, setCurrentReel] = useState(0);

  const reels = [
    { id: 1, user: 'Sarah Chen', name: 'Giselle Variations', desc: 'Practicing the final variation 🩰✨', song: 'Original Sound - Sarah Chen' },
    { id: 2, user: 'Alex Rivera', name: 'Midnight Loop', desc: 'Building up a new beat from scratch 🎸🔥', song: 'Neon Nights Edit - Rivera' },
  ];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 pt-20">
      <div className="relative w-full max-w-md h-[80vh] bg-surface rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        {/* Placeholder for actual video element */}
        <div className="absolute inset-0 bg-surface-hover flex items-center justify-center">
           <img src={`https://images.unsplash.com/photo-${1515000000000 + currentReel}?w=800&h=1600&fit=crop`} alt="Reel bg" className="w-full h-full object-cover opacity-60" />
           <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
           <p className="absolute text-white/50 font-bold text-lg tracking-widest z-0 top-1/2 -translate-y-1/2 uppercase border p-4 border-white/20 rotate-12 backdrop-blur-sm">Video Player</p>
        </div>

        {/* Right Action Bar */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-6 items-center z-10">
          <button className="flex flex-col items-center gap-1 group">
             <div className="p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 group-hover:bg-brand-pink/20 transition-colors">
               <Heart className="w-7 h-7 text-white" />
             </div>
             <span className="text-xs font-bold text-white shadow-black drop-shadow-md">342K</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
             <div className="p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 group-hover:bg-white/20 transition-colors">
               <MessageCircle className="w-7 h-7 text-white" />
             </div>
             <span className="text-xs font-bold text-white">1.2K</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
             <div className="p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 group-hover:bg-white/20 transition-colors">
               <Share2 className="w-7 h-7 text-white" />
             </div>
             <span className="text-xs font-bold text-white">Share</span>
          </button>
        </div>

        {/* Bottom Details */}
        <div className="absolute bottom-0 left-0 right-16 p-6 z-10">
           <div className="flex items-center gap-3 mb-3">
             <img src={`https://i.pravatar.cc/150?u=${reels[currentReel].id}`} className="w-10 h-10 rounded-full border border-white" alt="Avatar"/>
             <span className="font-bold text-lg drop-shadow-md">{reels[currentReel].user}</span>
             <button className="px-3 py-1 bg-transparent border border-white rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm hover:bg-white hover:text-black transition">Follow</button>
           </div>
           <p className="text-sm font-medium mb-4 drop-shadow-md lg:truncate">{reels[currentReel].desc}</p>
           
           <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full w-fit border border-white/10">
             <Music className="w-4 h-4 text-brand-cyan animate-pulse" />
             <span className="text-xs font-medium truncate w-32">{reels[currentReel].song}</span>
           </div>
        </div>

      </div>
    </div>
  )
}
