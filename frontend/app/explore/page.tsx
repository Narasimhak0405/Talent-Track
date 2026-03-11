import Link from 'next/link';
import { Search, Filter, Play, MapPin } from 'lucide-react';

export default function Explore() {
  const mockTalents = [
    { id: 1, name: 'Alex Rivera', role: 'Guitarist & Producer', location: 'Los Angeles, CA', image: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Sarah Chen', role: 'Contemporary Dancer', location: 'New York, NY', image: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Marcus Doe', role: 'Stand-up Comedian', location: 'Chicago, IL', image: 'https://i.pravatar.cc/150?u=3' },
    { id: 4, name: 'Elena Rostova', role: 'Digital Illustrator', location: 'London, UK', image: 'https://i.pravatar.cc/150?u=4' },
    { id: 5, name: 'David Kim', role: 'Hip Hop Choreographer', location: 'Seoul, KR', image: 'https://i.pravatar.cc/150?u=5' },
    { id: 6, name: 'Mia Santos', role: 'Vocalist / Singer', location: 'Miami, FL', image: 'https://i.pravatar.cc/150?u=6' },
  ];

  return (
    <div className="min-h-screen pt-24 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Discover <span className="text-gradient">Talent</span></h1>
          <p className="text-gray-400">Find the perfect creator or performer for your next project or show.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by skill, name, or role..." 
              className="w-full bg-surface glass-panel border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-brand-cyan transition-colors"
            />
          </div>
          <button className="glass-panel border border-white/10 p-3 rounded-xl hover:bg-white/5 transition">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-4 scrollbar-hide">
        {['All', 'Music', 'Dance', 'Acting', 'Comedy', 'Art & Design', 'Sports', 'Photography'].map(cat => (
          <button key={cat} className="px-6 py-2 rounded-full border border-white/10 glass-panel whitespace-nowrap hover:bg-brand-cyan/20 hover:border-brand-cyan/50 transition font-medium">
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {mockTalents.map(talent => (
          <div key={talent.id} className="glass-panel rounded-2xl overflow-hidden border border-white/10 group cursor-pointer hover:border-brand-cyan/50 transition-all hover:-translate-y-1">
            <div className="h-48 bg-surface-hover relative overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${1500000000000 + talent.id}?w=600&h=400&fit=crop`} alt="Cover" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <button className="absolute bottom-4 right-4 bg-brand-cyan text-black p-3 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)] translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
            
            <div className="p-6 relative">
              <img src={talent.image} alt={talent.name} className="w-16 h-16 rounded-full border-4 border-background absolute -top-8 left-6" />
              
              <div className="mt-8">
                <h3 className="text-xl font-bold">{talent.name}</h3>
                <p className="text-brand-cyan font-medium text-sm mb-3">{talent.role}</p>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <MapPin className="w-3 h-3" /> {talent.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
