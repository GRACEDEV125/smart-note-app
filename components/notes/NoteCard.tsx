import Link from 'next/link';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface NoteCardProps {
  note: {
    id: string;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
  };
}

export default function NoteCard({ note }: NoteCardProps) {
  const preview = note.content?.substring(0, 150) || 'Tidak ada konten';

  return (
    <Link href={`/notes/${note.id}`}>
      <div className="glass-card p-6 h-full hover:scale-105 transition-transform cursor-pointer">
        <h3 className="text-xl font-semibold mb-3 truncate">{note.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{preview}</p>
        <div className="flex justify-between text-xs text-gray-500">
          <span>
            🕒 {format(new Date(note.updated_at), 'dd MMM yyyy', { locale: id })}
          </span>
          <span>📝 {note.content?.length || 0} karakter</span>
        </div>
      </div>
    </Link>
  );
}