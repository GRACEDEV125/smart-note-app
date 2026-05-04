'use client';

import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      window.location.href = session ? '/dashboard' : '/login';
    };
    check();
  }, []);

  return <div className="min-h-screen flex items-center justify-center text-gray-400">⏳ Memuat...</div>;
}