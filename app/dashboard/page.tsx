'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function DashboardPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [totalNotes, setTotalNotes] = useState(0);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, count } = await supabase
      .from('notes')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(6);

    setNotes(data || []);
    setTotalNotes(count || 0);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-gray-400 mt-1">Total {totalNotes} catatan</p>
        </div>
        <Link href="/notes/new" className="px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-semibold rounded-lg hover:from-teal-300 hover:to-cyan-300 transition-all">
          + Catatan Baru
        </Link>
      </div>

      {notes.length > 0 ? (
        <div className="bento-grid">
          {notes.map((note) => (
            <Link key={note.id} href={`/notes/${note.id}`} className="glass-card p-6 hover:scale-105 transition-transform">
              <h3 className="text-xl font-semibold mb-3 truncate">{note.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">{note.content?.substring(0, 150) || 'Tidak ada konten'}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold mb-2">Belum ada catatan</h3>
          <p className="text-gray-400">Mulai buat catatan pertama Anda sekarang!</p>
        </div>
      )}
    </div>
  );
}