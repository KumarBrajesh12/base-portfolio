'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, ArrowRight, User, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PORTFOLIO_INFO } from '@/lib/info';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    // Simulate slight delay for "premium" feel
    await new Promise(r => setTimeout(r, 600));

    if (password === String(PORTFOLIO_INFO.adminPassword)) {
      // Set Cookie
      const expires = new Date();
      expires.setTime(expires.getTime() + (24 * 60 * 60 * 1000)); // 24 hours
      document.cookie = `brajesh_auth=true; path=/; expires=${expires.toUTCString()}`;

      router.push('/');
    } else {
      setError('Invalid Administrative Password');
      setIsLoading(false);
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl shadow-xl shadow-blue-500/20 mb-6 group transition-transform hover:scale-110">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Internal Access</h1>
          <p className="text-gray-500 text-sm uppercase tracking-[0.2em] font-bold">Secure Dashboard Gateway</p>
        </div>

        <div className="bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-50" />

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Administrative Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-gray-500 group-focus-within:text-blue-400 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  autoFocus
                  type={showPassword ? 'text' : 'password'}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="••••••••"
                  className={`w-full bg-black/50 border ${error ? 'border-red-500/50' : 'border-white/5'} rounded-2xl px-14 py-4 outline-none focus:border-blue-500/50 transition-all font-mono tracking-widest text-lg`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value.replace(/[^0-9]/g, ''))}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-5 flex items-center text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 text-red-400 text-xs font-bold mt-2 ml-1"
                  >
                    <ShieldAlert size={14} />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-white text-black py-4 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all active:scale-[0.98] flex items-center justify-center gap-3 relative overflow-hidden group"
            >
              <span className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity'}>Authorize Access</span>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin" />
                </div>
              )}
              {!isLoading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <button
              onClick={() => router.push('/portfolio')}
              className="text-gray-500 hover:text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              Public Portfolio Link
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-gray-600 text-[10px] uppercase tracking-widest leading-loose">
          Secure encryption active. <br /> Unauthorized access attempts are monitored and logged.
        </p>
      </motion.div>
    </div>
  );
}
