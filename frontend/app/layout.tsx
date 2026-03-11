"use client";
import Link from 'next/link';
import './globals.css';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

function Navigation() {
  const { user, logout } = useAuth();

  return (
    <div className="fixed top-0 w-full z-50 glass-panel border-b border-white/5 hidden md:block">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tighter">
          Talent<span className="text-gradient">Track</span>
        </Link>
        
        <div className="flex gap-8 items-center text-sm font-medium text-gray-400">
          <Link href="/feed" className="hover:text-white transition">Home</Link>
          <Link href="/explore" className="hover:text-white transition">Discover</Link>
          <Link href="/reels" className="hover:text-white transition">Reels</Link>
          <Link href="/shows" className="hover:text-white transition">Opportunities</Link>
          <Link href="/dashboard" className="hover:text-white transition">Dashboard</Link>
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/portfolio" className="flex items-center gap-2 pl-4 border-l border-white/10">
                 <img src={user.profilePhoto || "https://i.pravatar.cc/150?u=a042581f4e29026704d"} className="w-8 h-8 rounded-full border border-brand-cyan" />
                 <span className="text-sm font-bold text-white hidden lg:block">{user.name}</span>
              </Link>
              <button onClick={logout} className="text-xs text-gray-400 hover:text-brand-pink transition ml-2">Logout</button>
            </div>
          ) : (
            <div className="flex gap-4 pl-4 border-l border-white/10">
               <Link href="/login" className="text-sm font-medium text-white hover:text-brand-cyan transition pt-1.5">Login</Link>
               <Link href="/register" className="text-sm font-bold px-4 py-1.5 rounded-lg bg-white text-black hover:bg-gray-200 transition">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen relative">
        <AuthProvider>
          <Navigation />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
