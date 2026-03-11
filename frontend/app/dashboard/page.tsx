import { Settings, TrendingUp, Users, Presentation, CheckCircle, Activity, Sparkles } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-24 px-8 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Creator Dashboard</h1>
          <p className="text-gray-400">Welcome back, Alex. Here's your performance overall.</p>
        </div>
        <button className="p-3 glass-panel border border-white/10 rounded-xl hover:bg-white/5 transition"><Settings className="w-5 h-5" /></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Profile Views', value: '45.2K', icon: Users, color: 'text-brand-cyan' },
          { label: 'Followers Gained', value: '+1,204', icon: TrendingUp, color: 'text-brand-purple' },
          { label: 'Event Invitations', value: '5', icon: Presentation, color: 'text-brand-pink' },
          { label: 'Applications Accepted', value: '2', icon: CheckCircle, color: 'text-green-400' }
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel border border-white/10 rounded-2xl p-6 hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - AI Match */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-panel border border-brand-cyan/30 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-brand-cyan" />
              <h2 className="text-xl font-bold">AI Talent Matches</h2>
            </div>
            <p className="text-sm text-gray-400 mb-6">Based on your portfolio elements and recent acoustic performances, our AI suggests these highly relevant opportunities:</p>
            
            <div className="space-y-4">
              {[
                { title: 'Acoustic Sets @ The Lounge', match: '98%', org: 'Sunset Records' },
                { title: 'Session Guitarist Needed', match: '92%', org: 'Studio B Productions' }
              ].map((match, idx) => (
                <div key={idx} className="p-4 bg-surface-hover border border-white/5 rounded-xl flex justify-between items-center hover:border-brand-cyan/50 transition-colors cursor-pointer">
                  <div>
                    <h4 className="font-bold text-white mb-1">{match.title}</h4>
                    <p className="text-xs text-gray-400">{match.org}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-brand-cyan font-black text-lg">{match.match} Match</div>
                    <button className="text-xs bg-white text-black px-4 py-1.5 rounded-full mt-2 font-bold hover:bg-gray-200">Apply Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Activity className="w-5 h-5 text-gray-400" /> Recent Activity
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple"><Presentation className="w-4 h-4"/></div>
                 <div>
                   <p className="text-sm">You applied to <span className="text-white font-bold cursor-pointer hover:underline">Summer Music Festival 2026</span></p>
                   <p className="text-xs text-gray-500">2 days ago</p>
                 </div>
              </div>
              <div className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan"><Users className="w-4 h-4"/></div>
                 <div>
                   <p className="text-sm">A recruiter from <span className="text-white font-bold cursor-pointer hover:underline">Sony Music</span> viewed your portfolio.</p>
                   <p className="text-xs text-gray-500">3 days ago</p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Profile Completeness */}
        <div className="glass-panel border border-white/10 rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">Profile Strength</h2>
          <div className="relative pt-4 mb-6">
            <div className="flex mb-2 items-center justify-between">
              <div><span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20">Pro</span></div>
              <div className="text-right"><span className="text-xs font-semibold inline-block text-brand-cyan">85%</span></div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-surface-hover border border-white/5">
              <div style={{ width: "85%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-brand-cyan to-brand-purple"></div>
            </div>
          </div>
          
          <h3 className="font-bold text-sm text-gray-300 mb-3">Tasks to reach 100%</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-gray-400 line-through"><CheckCircle className="w-4 h-4 text-green-400" /> Add Profile Photo</li>
            <li className="flex items-center gap-3 text-sm text-gray-400 line-through"><CheckCircle className="w-4 h-4 text-green-400" /> Upload First Video</li>
            <li className="flex items-center gap-3 text-sm text-white"><div className="w-4 h-4 rounded-full border-2 border-brand-pink" /> Connect Instagram</li>
            <li className="flex items-center gap-3 text-sm text-white"><div className="w-4 h-4 rounded-full border-2 border-brand-pink" /> Add 3 Skill Tags</li>
          </ul>
          
          <button className="w-full mt-8 py-3 rounded-xl bg-white/5 border border-white/10 font-bold hover:bg-white/10 transition">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  )
}
