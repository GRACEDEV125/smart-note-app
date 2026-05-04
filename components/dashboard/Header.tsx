'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function Header() {
  const [time, setTime] = useState(new Date());
  const [stats, setStats] = useState({ total: 0, today: 0 });
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    fetchStats();
    return () => clearInterval(timer);
  }, []);

  const fetchStats = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { count: total } = await supabase
      .from('notes')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .is('deleted_at', null);

    const { count: today } = await supabase
      .from('notes')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .gte('created_at', new Date().toISOString().split('T')[0])
      .is('deleted_at', null);

    setStats({ total: total || 0, today: today || 0 });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <header className="glass-card p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Link href="/dashboard">
            <h1 className="text-3xl font-bold neon-text mb-2">
              📝 Smart Notes
            </h1>
          </Link>
          <div className="text-2xl font-mono text-gray-300">
            {format(time, 'HH:mm:ss')}
          </div>
          <div className="text-sm text-gray-400 mt-1">
            {format(time, 'EEEE, dd MMMM yyyy', { locale: id })}
          </div>
        </div>

        <div className="flex gap-4">
          <Link href="/notes">
            <div className="glass-card p-4 text-center cursor-pointer hover:bg-white/10 transition-all">
              <div className="text-sm text-gray-400">Total Catatan</div>
              <div className="text-2xl font-bold text-teal-400">{stats.total}</div>
            </div>
          </Link>
          <div className="glass-card p-4 text-center">
            <div className="text-sm text-gray-400">Hari Ini</div>
            <div className="text-2xl font-bold text-teal-400">{stats.today}</div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg 
                   hover:bg-red-500/30 transition-all"
        >
          🚪 Logout
        </button>
      </div>
    </header>
  );
}