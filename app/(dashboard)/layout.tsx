import { supabase } from '@/lib/supabase';
import { redirect } from 'next/navigation';
import Header from '@/components/dashboard/Header';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      redirect('/login');
    }
  } catch {
    // Biarkan lewat - client-side yang handle auth
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">{children}</main>
      </div>
    </div>
  );
}