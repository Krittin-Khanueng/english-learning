'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">เข้าสู่ระบบ</h1>
      {sent ? (
        <p className="text-green-700">ส่งลิงก์เข้าสู่ระบบไปที่อีเมลแล้ว เช็กเมลได้เลย</p>
      ) : (
        <form onSubmit={sendLink} className="flex flex-col gap-3">
          <input
            type="email" required value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="อีเมลของคุณ"
            className="rounded-lg border p-3"
          />
          <button className="rounded-lg bg-black p-3 text-white">ส่งลิงก์เข้าสู่ระบบ</button>
          {error && <p className="text-red-600">{error}</p>}
        </form>
      )}
    </main>
  );
}
