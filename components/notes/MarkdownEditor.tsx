'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { supabase } from '@/lib/supabase';
import { security } from '@/lib/security';
import toast from 'react-hot-toast';

interface MarkdownEditorProps {
  noteId?: string;
  initialTitle?: string;
  initialContent?: string;
}

export function MarkdownEditor({
  noteId,
  initialTitle = '',
  initialContent = '',
}: MarkdownEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isPreview, setIsPreview] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (title || content) {
        saveNote();
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [title, content]);

  const saveNote = useCallback(async () => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      const sanitizedTitle = security.sanitizeInput(title);
      const sanitizedContent = security.sanitizeInput(content);
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) throw new Error('Tidak terautentikasi');

      if (noteId) {
        await supabase
          .from('notes')
          .update({
            title: sanitizedTitle,
            content: sanitizedContent,
          })
          .eq('id', noteId);
      } else {
        const { data } = await supabase
          .from('notes')
          .insert({
            user_id: user.id,
            title: sanitizedTitle || 'Catatan Tanpa Judul',
            content: sanitizedContent,
          })
          .select()
          .single();

        if (data) {
          window.history.replaceState({}, '', `/notes/${data.id}`);
        }
      }

      setLastSaved(new Date());
    } catch (error) {
      toast.error('Gagal menyimpan catatan');
    } finally {
      setIsSaving(false);
    }
  }, [title, content, noteId, isSaving]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          {noteId ? 'Edit Catatan' : 'Catatan Baru'}
        </h2>
        <div className="flex gap-4 items-center">
          {lastSaved && (
            <span className="text-sm text-gray-400">
              ✅ Tersimpan • {lastSaved.toLocaleTimeString('id-ID')}
            </span>
          )}
          {isSaving && (
            <span className="text-sm text-teal-400 animate-pulse">
              💾 Menyimpan...
            </span>
          )}
          <button
            onClick={() => setIsPreview(!isPreview)}
            className="px-4 py-2 glass-card hover:bg-white/10 transition-all"
          >
            {isPreview ? '✏️ Edit' : '👁️ Preview'}
          </button>
        </div>
      </div>

      {!isPreview ? (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Judul catatan..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-3xl font-bold bg-transparent outline-none 
                     text-white placeholder-gray-600"
          />
          <textarea
            placeholder="Mulai menulis dengan Markdown...

# Heading 1
## Heading 2
**Bold text**
*Italic text*
`code`
- List item"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-96 bg-white/5 rounded-xl p-6 outline-none 
                     text-white placeholder-gray-600 resize-none font-mono
                     border border-white/10 focus:border-teal-400"
          />
        </div>
      ) : (
        <div className="glass-card p-8 prose-custom max-w-none">
          <h1 className="text-4xl font-bold mb-6 neon-text">{title}</h1>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}