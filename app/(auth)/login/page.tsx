'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error('Password minimal 6 karakter');
      return;
    }
    
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message.includes('Invalid login')) {
          toast.error('Email atau password salah');
        } else {
          toast.error(error.message);
        }
        return;
      }
      window.location.href = '/dashboard';
    } catch (error: any) {
      toast.error('Gagal login');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (password.length < 6) {
      toast.error('Password minimal 6 karakter');
      return;
    }
    
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      
      if (error) {
        if (error.message.includes('already')) {
          toast.success('Akun sudah ada! Silakan login.');
          setMode('login');
        } else {
          toast.error(error.message);
        }
        return;
      }
      
      toast.success('Registrasi berhasil! Silakan login.');
      setMode('login');
      setPassword('');
    } catch (error: any) {
      toast.error('Gagal daftar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold neon-text mb-2">📝 Smart Note</h1>
          <p className="text-gray-400">
            {mode === 'login' ? 'Masuk ke akun Anda' : 'Daftar akun baru'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-teal-400" 
            placeholder="Email" 
            required 
          />
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-teal-400" 
            placeholder="Password (min 6 karakter)" 
            required 
          />

          {mode === 'login' ? (
            <>
              <button 
                type="submit" 
                disabled={loading} 
                className="w-full py-3 bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-semibold rounded-lg hover:from-teal-300 hover:to-cyan-300 transition-all disabled:opacity-50"
              >
                {loading ? '⏳ Memproses...' : '🔑 Masuk'}
              </button>
              <p className="text-center text-gray-400 text-sm">
                Belum punya akun?{' '}
                <button type="button" onClick={() => setMode('register')} className="text-teal-400 hover:text-teal-300">
                  Daftar di sini
                </button>
              </p>
            </>
          ) : (
            <>
              <button 
                type="button"
                onClick={handleRegister}
                disabled={loading} 
                className="w-full py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all disabled:opacity-50"
              >
                {loading ? '⏳ Memproses...' : '📝 Daftar'}
              </button>
              <p className="text-center text-gray-400 text-sm">
                Sudah punya akun?{' '}
                <button type="button" onClick={() => setMode('login')} className="text-teal-400 hover:text-teal-300">
                  Masuk di sini
                </button>
              </p>
            </>
          )}
        </form>
      </div>
    </div>
  );
}