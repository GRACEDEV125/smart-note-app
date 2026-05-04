'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { MarkdownEditor } from '@/components/notes/MarkdownEditor';
import toast from 'react-hot-toast';

export default function EditNotePage() {
  const { id } = useParams();
  const router = useRouter();
  const [note, setNote] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      toast.error('Catatan tidak ditemukan');
      router.push('/notes');
      return;
    }

    setNote(data);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm('Yakin hapus catatan ini?')) return;

    const { error } = await supabase
      .from('notes')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      toast.error('Gagal menghapus');
      return;
    }

    toast.success('Catatan dihapus');
    router.push('/notes');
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
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← Kembali
        </button>
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg 
                   hover:bg-red-500/30 transition-all"
        >
          🗑️ Hapus
        </button>
      </div>
      <MarkdownEditor
        noteId={note.id}
        initialTitle={note.title}
        initialContent={note.content}
      />
    </div>
  );
}