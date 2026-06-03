import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">สวัสดี 👋</h1>
      <p className="mt-2 text-gray-600">{user?.email}</p>
      <p className="mt-6 text-gray-400">ยังไม่มีบทเรียน — จะเพิ่มในขั้นถัดไป</p>
    </main>
  );
}
