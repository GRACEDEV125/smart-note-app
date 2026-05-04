import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-gray-400 mt-1">Selamat datang di Smart Note!</p>
        </div>
        <Link
          href="/notes/new"
          className="px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 
                   text-black font-semibold rounded-lg hover:from-teal-300 
                   hover:to-cyan-300 transition-all"
        >
          + Catatan Baru
        </Link>
      </div>

      <div className="glass-card p-12 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold mb-2">Mulai Menulis!</h3>
        <p className="text-gray-400 mb-6">
          Buat catatan pertama Anda sekarang juga.
        </p>
        <Link
          href="/notes/new"
          className="px-8 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 
                   text-black font-semibold rounded-lg hover:from-teal-300 
                   hover:to-cyan-300 transition-all inline-block"
        >
          ✍️ Buat Catatan Baru
        </Link>
      </div>

      <div className="bento-grid mt-8">
        <Link href="/notes" className="glass-card p-6 hover:scale-105 transition-transform">
          <div className="text-4xl mb-3">📚</div>
          <h3 className="text-xl font-semibold mb-2">Semua Catatan</h3>
          <p className="text-gray-400 text-sm">Lihat dan kelola semua catatan Anda</p>
        </Link>

        <Link href="/notes/new" className="glass-card p-6 hover:scale-105 transition-transform">
          <div className="text-4xl mb-3">✍️</div>
          <h3 className="text-xl font-semibold mb-2">Tulis Baru</h3>
          <p className="text-gray-400 text-sm">Mulai menulis catatan dengan Markdown</p>
        </Link>

        <div className="glass-card p-6">
          <div className="text-4xl mb-3">🔔</div>
          <h3 className="text-xl font-semibold mb-2">Notifikasi</h3>
          <p className="text-gray-400 text-sm">Aktifkan notifikasi untuk pengingat</p>
        </div>
      </div>
    </div>
  );
}