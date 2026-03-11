export default function Profile() {
  return (
    <div className="min-h-screen pb-20">
      
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full relative">
        <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2000&auto=format&fit=crop" alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative -mt-24">
        {/* Profile Header Card */}
        <div className="glass-panel border border-white/10 rounded-3xl p-6 sm:p-10 mb-8 relative">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 sm:items-end">
            <img 
              src="https://images.unsplash.com/photo-1516280440502-3c224af8fa22?w=400&h=400&fit=crop" 
              alt="Profile" 
              className="w-32 h-32 sm:w-48 sm:h-48 rounded-2xl border-4 border-background object-cover shadow-2xl z-10 -mt-20 sm:-mt-24"
            />
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-black mb-1">Alex Rivera</h1>
                  <p className="text-brand-cyan font-bold text-lg">Lead Guitarist & Audio Producer</p>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-2 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition">Follow</button>
                  <button className="px-6 py-2 rounded-xl glass-panel border border-white/20 font-bold hover:bg-white/10 transition">Message</button>
                </div>
              </div>
              <p className="text-gray-400 text-sm max-w-2xl mt-4">
                Versatile live performer with 8+ years of experience across jazz, rock, and neo-soul. Specialized in studio mixing and live loop creation. Looking for touring bands and festival spots.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/5">
            <div>
              <div className="text-2xl font-bold">142K</div>
              <div className="text-gray-400 text-sm">Followers</div>
            </div>
            <div>
              <div className="text-2xl font-bold">4.2M</div>
              <div className="text-gray-400 text-sm">Total Views</div>
            </div>
            <div>
              <div className="text-2xl font-bold">Los Angeles</div>
              <div className="text-gray-400 text-sm">Location</div>
            </div>
            <div>
              <div className="text-brand-cyan text-sm font-bold border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 rounded-full inline-block mb-1">Verified Talent</div>
            </div>
          </div>
        </div>

        {/* Portfolio Tabs */}
        <div className="flex gap-8 border-b border-white/10 mb-8">
          <button className="pb-4 text-white font-bold border-b-2 border-brand-cyan">Portfolio</button>
          <button className="pb-4 text-gray-400 font-medium hover:text-white transition">Posts</button>
          <button className="pb-4 text-gray-400 font-medium hover:text-white transition">Achievements</button>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(item => (
            <div key={item} className="glass-panel rounded-2xl aspect-[4/5] relative group cursor-pointer overflow-hidden border border-white/5 hover:border-brand-purple/50 transition-all">
               <div className="absolute inset-0 bg-surface-hover flex items-center justify-center text-gray-500 group-hover:scale-105 transition-transform">
                 Video Thumbnail {item}
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                 <h3 className="font-bold text-lg">Live at The Roxy</h3>
                 <p className="text-sm text-brand-cyan">1.2M views</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
