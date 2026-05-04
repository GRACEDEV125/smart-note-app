'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .order('updated_at', { ascending: false });

      setNotes(data || []);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin text-4xl">⏳</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Semua Catatan</h2>
        <Link
          href="/notes/new"
          className="px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 
                   text-black font-semibold rounded-lg hover:from-teal-300 
                   hover:to-cyan-300 transition-all"
        >
          + Catatan Baru
        </Link>
      </div>

      {notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <Link
              key={note.id}
              href={`/notes/${note.id}`}
              className="glass-card p-6 hover:scale-105 transition-transform"
            >
              <h3 className="text-xl font-semibold mb-3 truncate">{note.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                {note.content?.substring(0, 150) || 'Tidak ada konten'}
              </p>
              <div className="flex justify-between text-xs text-gray-500">
                <span>🕒 {new Date(note.updated_at).toLocaleDateString('id-ID')}</span>
                <span>📝 {note.content?.length || 0} karakter</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-semibold mb-2">Tidak ada catatan</h3>
          <p className="text-gray-400 mb-6">Klik tombol di atas untuk membuat catatan baru</p>
          <Link
            href="/notes/new"
            className="px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 
                     text-black font-semibold rounded-lg hover:from-teal-300 
                     hover:to-cyan-300 transition-all inline-block"
          >
            + Buat Catatan
          </Link>
        </div>
      )}
    </div>
  );
}