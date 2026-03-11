import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';

export default function Shows() {
  const events = [
    { id: 1, title: 'Summer Music Festival 2026', type: 'SHOW', org: 'LiveNation Indie', loc: 'Austin, TX', date: 'Jul 15', applicants: 142, tags: ['Bands', 'Soloists', 'DJ'] },
    { id: 2, title: 'Netflix Stand-up Auditions', type: 'AUDITION', org: 'Comedy Central Talent', loc: 'Los Angeles, CA', date: 'Aug 02', applicants: 850, tags: ['Comedy', 'Improv'] },
    { id: 3, title: 'Urban Dance Battle Vol. 4', type: 'COMPETITION', org: 'StreetStyles', loc: 'New York, NY', date: 'Jun 22', applicants: 64, tags: ['Hip Hop', 'Breaking'] },
    { id: 4, title: 'Indie Game Voice Acting', type: 'AUDITION', org: 'Pixel Studios', loc: 'Remote', date: 'May 30', applicants: 312, tags: ['Voice Acting'] },
  ];

  return (
    <div className="min-h-screen pt-24 px-8 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Stage <span className="text-gradient">Opportunities</span></h1>
          <p className="text-gray-400">Discover shows, auditions, and competitions looking for your talent.</p>
        </div>
        <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-gray-200 transition shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Post Opportunity
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <button className="px-6 py-2 rounded-full border border-brand-purple bg-brand-purple/20 text-brand-purple font-medium">All Events</button>
        <button className="px-6 py-2 rounded-full border border-white/10 glass-panel font-medium hover:text-white transition text-gray-400">Auditions</button>
        <button className="px-6 py-2 rounded-full border border-white/10 glass-panel font-medium hover:text-white transition text-gray-400">Competitions</button>
        <button className="px-6 py-2 rounded-full border border-white/10 glass-panel font-medium hover:text-white transition text-gray-400">Shows</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {events.map((event, idx) => (
          <div key={event.id} className="glass-panel border border-white/10 rounded-2xl p-6 group cursor-pointer hover:border-brand-purple/50 transition-all flex flex-col sm:flex-row gap-6">
            <div className="w-full sm:w-40 h-40 bg-surface-hover rounded-xl overflow-hidden relative border border-white/5 flex-shrink-0">
               <img src={`https://images.unsplash.com/photo-${1510000000000 + idx}?w=300&h=300&fit=crop`} alt="Event" className="w-full h-full object-cover opacity-70 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
               <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                 {event.type}
               </div>
            </div>
            
            <div className="flex flex-col flex-1 justify-between py-2">
              <div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-brand-purple transition-colors">{event.title}</h3>
                <p className="text-sm text-brand-cyan font-medium mb-3">by {event.org}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {event.date}</div>
                  <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.loc}</div>
                  <div className="flex items-center gap-1"><Users className="w-4 h-4" /> {event.applicants} applied</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {event.tags.map(tag => (
                    <span key={tag} className="bg-white/5 border border-white/10 text-xs px-2 py-1 rounded-md text-gray-300">{tag}</span>
                  ))}
                </div>
                <button className="text-brand-purple group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
