'use client';

import { MarkdownEditor } from '@/components/notes/MarkdownEditor';
import { useRouter } from 'next/navigation';

export default function NewNotePage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.back()}
        className="text-gray-400 hover:text-white transition-colors"
      >
        ← Kembali
      </button>
      <MarkdownEditor />
    </div>
  );
}