import { Search, Phone, Video, MoreVertical, Paperclip, Send, Smile } from 'lucide-react';

export default function Messages() {
  return (
    <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto pb-8 h-screen flex flex-col">
      <div className="flex-1 glass-panel border border-white/10 rounded-2xl overflow-hidden flex">
        
        {/* Sidebar */}
        <div className="w-80 border-r border-white/5 bg-surface-hover/30 flex flex-col hidden md:flex">
          <div className="p-4 border-b border-white/5">
            <h2 className="text-xl font-bold mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full bg-surface border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {[
              { name: 'Sony Music Recruiting', time: '10:42 AM', preview: 'We reviewed your latest acoustic...', unread: 2, active: true },
              { name: 'Sarah Chen', time: 'Yesterday', preview: 'That sounds like a great collab i...', unread: 0, active: false },
              { name: 'Downtown Open Mic', time: 'Mon', preview: 'Your slot is confirmed for 8PM.', unread: 0, active: false },
              { name: 'Marcus Doe', time: 'Mon', preview: 'Hahaha yeah the crowd loved it.', unread: 0, active: false }
            ].map((chat, idx) => (
              <div key={idx} className={`p-4 flex gap-3 cursor-pointer transition-colors ${chat.active ? 'bg-brand-purple/10 border-l-2 border-brand-purple' : 'hover:bg-white/5 border-l-2 border-transparent'}`}>
                 <img src={`https://i.pravatar.cc/150?u=${idx + 10}`} className="w-12 h-12 rounded-full" />
                 <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-baseline mb-1">
                     <h4 className={`font-bold text-sm truncate ${chat.unread > 0 ? 'text-white' : 'text-gray-300'}`}>{chat.name}</h4>
                     <span className="text-[10px] text-gray-500">{chat.time}</span>
                   </div>
                   <p className="text-xs text-gray-400 truncate">{chat.preview}</p>
                 </div>
                 {chat.unread > 0 && (
                   <div className="w-5 h-5 rounded-full bg-brand-purple text-white text-[10px] font-bold flex items-center justify-center self-center shrink-0">
                     {chat.unread}
                   </div>
                 )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-surface/50">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=10" className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-bold">Sony Music Recruiting</h3>
                <p className="text-xs text-brand-cyan">Active Now</p>
              </div>
            </div>
            <div className="flex gap-4 text-gray-400">
              <button className="hover:text-white transition"><Phone className="w-5 h-5" /></button>
              <button className="hover:text-white transition"><Video className="w-5 h-5" /></button>
              <button className="hover:text-white transition"><MoreVertical className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto space-y-6 flex flex-col justify-end">
             <div className="flex flex-col gap-4">
                <div className="flex gap-3 max-w-[80%]">
                  <img src="https://i.pravatar.cc/150?u=10" className="w-8 h-8 rounded-full self-end" />
                  <div className="bg-surface-hover border border-white/5 p-3 rounded-2xl rounded-bl-sm text-sm text-gray-200">
                    Hi Alex! We came across your portfolio and were really impressed by your live looping sessions at The Roxy.
                  </div>
                </div>
                
                <div className="flex gap-3 max-w-[80%]">
                  <img src="https://i.pravatar.cc/150?u=10" className="w-8 h-8 rounded-full self-end opacity-0" />
                  <div className="bg-surface-hover border border-white/5 p-3 rounded-2xl rounded-bl-sm text-sm text-gray-200">
                    Are you currently signed or looking for representation? We're putting together a roster for an upcoming indie label project.
                  </div>
                </div>

                <div className="flex gap-3 max-w-[80%] self-end">
                  <div className="bg-gradient-to-r from-brand-purple to-brand-cyan p-3 rounded-2xl rounded-br-sm text-sm text-white font-medium shadow-[0_5px_15px_rgba(147,51,234,0.3)]">
                    Hey! Thanks so much for reaching out. I'm currently independent and definitely interested in discussing representation. 
                  </div>
                </div>
             </div>
          </div>
          
          <div className="p-4 bg-surface-hover/50 border-t border-white/5">
             <div className="flex items-center gap-3 bg-surface border border-white/10 rounded-full px-4 py-2">
               <button className="text-gray-400 hover:text-white transition"><Paperclip className="w-5 h-5" /></button>
               <input 
                 type="text" 
                 placeholder="Type your message..." 
                 className="flex-1 bg-transparent border-none outline-none text-sm text-white px-2"
               />
               <button className="text-gray-400 hover:text-white transition"><Smile className="w-5 h-5" /></button>
               <button className="bg-brand-purple text-white p-2 rounded-full hover:scale-105 transition-transform"><Send className="w-4 h-4 translate-x-px -translate-y-px" /></button>
             </div>
          </div>
        </div>

      </div>
    </div>
  )
}
