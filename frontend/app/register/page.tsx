"use client";
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  
  const [role, setRole] = useState('TALENT');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await register({ name, email, password, role });
      router.push('/feed');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-brand-purple/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative z-10 border border-white/10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Profile</h1>
          <p className="text-gray-400">Join the new stage for creators</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  value="TALENT" 
                  checked={role === 'TALENT'}
                  onChange={() => setRole('TALENT')}
                  className="peer sr-only" 
                />
                <div className="text-center px-4 py-2 rounded-xl border border-white/5 bg-surface-hover peer-checked:border-brand-purple peer-checked:bg-brand-purple/10 transition-all font-medium">
                  Talent
                </div>
              </label>
              <label className="cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  value="RECRUITER" 
                  checked={role === 'RECRUITER'}
                  onChange={() => setRole('RECRUITER')}
                  className="peer sr-only" 
                />
                <div className="text-center px-4 py-2 rounded-xl border border-white/5 bg-surface-hover peer-checked:border-brand-cyan peer-checked:bg-brand-cyan/10 transition-all font-medium">
                  Scout
                </div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Full Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-surface-hover border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-colors"
              placeholder="Alex Rivera"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-hover border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-colors"
              placeholder="you@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-hover border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold rounded-xl px-4 py-3 mt-6 hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-shadow disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
          Already have an account? <Link href="/login" className="text-brand-purple hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
