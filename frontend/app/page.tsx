import Link from 'next/link';
import { ArrowRight, Play, Star, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)] font-sans overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-purple/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 glass-panel border-b border-white/5 mx-auto max-w-7xl mt-4 rounded-2xl">
        <div className="text-2xl font-bold tracking-tighter">
          Talent<span className="text-gradient">Track</span>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/explore" className="text-sm font-medium hover:text-white text-gray-400 transition-colors">Explore</Link>
          <Link href="/shows" className="text-sm font-medium hover:text-white text-gray-400 transition-colors">Shows</Link>
          <Link href="/login" className="text-sm font-medium px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition">Log in</Link>
          <Link href="/register" className="text-sm font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-purple text-white shadow-lg shadow-brand-purple/20 hover:shadow-brand-cyan/40 transition">Sign up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-medium text-brand-cyan mb-8 border border-brand-cyan/30">
          <Star className="w-3 h-3" /> The new stage for creators
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1] max-w-4xl mb-6">
          Show Your Talent <br />
          <span className="text-gradient">To The World</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-2xl mb-12">
          A platform where performers and creators showcase their skills, build premium portfolios, and get discovered by top scouts.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/register" className="flex items-center gap-2 group px-8 py-4 rounded-xl font-bold text-lg bg-white text-black hover:bg-gray-100 transition-all">
            Create Profile <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/explore" className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg glass-panel hover:bg-white/10 transition-all border border-white/10">
            <Play className="w-5 h-5 text-brand-cyan" /> Explore Talent
          </Link>
        </div>
      </main>

      {/* Floating Mockup/Card Preview */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-32">
        <div className="glass-panel rounded-3xl p-2 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1516280440502-3c224af8fa22?q=80&w=2000&auto=format&fit=crop" 
            alt="Platform Preview" 
            className="rounded-2xl w-full h-[600px] object-cover opacity-80"
          />
          <div className="absolute bottom-10 left-10 z-20 glass-panel p-6 rounded-2xl flex items-center gap-6">
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Avatar" className="w-16 h-16 rounded-full border-2 border-brand-cyan" />
            <div>
              <h3 className="text-xl font-bold">Alex Rivera</h3>
              <p className="text-brand-cyan font-medium">Guitarist & Producer</p>
            </div>
            <div className="ml-8 text-right border-l border-white/10 pl-8">
              <div className="text-2xl font-bold">4.2M</div>
              <p className="text-sm text-gray-400">Views</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
