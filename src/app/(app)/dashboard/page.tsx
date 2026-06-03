import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { count: dueCount } = await supabase
    .from('srs_cards').select('vocab_id', { count: 'exact', head: true })
    .eq('user_id', user!.id).lte('due_date', new Date().toISOString().slice(0, 10));
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">สวัสดี 👋</h1>
      <p className="mt-2 text-gray-600">{user?.email}</p>
      <a href="/review" className="mt-6 block rounded-xl border p-4">
        การ์ดที่ต้องทบทวนวันนี้: <b>{dueCount ?? 0}</b>
      </a>
      <a href="/curriculum" className="mt-3 block rounded-xl bg-black p-4 text-center text-white">
        เรียนต่อ
      </a>
    </main>
  );
}
