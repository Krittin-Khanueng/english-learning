import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function CurriculumPage() {
  const supabase = await createClient();
  const { data: units } = await supabase
    .from('units')
    .select('id, title_th, phase, order_index, lessons(id, slug, title_th, order_index)')
    .order('order_index');
  const { data: { user } } = await supabase.auth.getUser();
  const { data: prog } = await supabase
    .from('progress').select('lesson_id, status').eq('user_id', user!.id);
  const doneSet = new Set((prog ?? []).filter((p) => p.status === 'completed').map((p) => p.lesson_id));

  // Flatten in order to compute sequential unlock.
  const ordered = (units ?? []).flatMap((u) =>
    [...(u.lessons as { id: string; slug: string; title_th: string; order_index: number }[])]
      .sort((a, b) => a.order_index - b.order_index)
      .map((l) => ({ ...l, unit: u })));
  const firstLockedIndex = ordered.findIndex((l) => !doneSet.has(l.id));

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">หลักสูตร</h1>
      {(units ?? []).map((u) => (
        <section key={u.id} className="mb-6">
          <h2 className="mb-2 font-semibold">เฟส {u.phase} · {u.title_th}</h2>
          <ul className="flex flex-col gap-2">
            {[...(u.lessons as { id: string; slug: string; title_th: string; order_index: number }[])]
              .sort((a, b) => a.order_index - b.order_index)
              .map((l) => {
                const globalIndex = ordered.findIndex((x) => x.id === l.id);
                const done = doneSet.has(l.id);
                const locked = globalIndex > firstLockedIndex && firstLockedIndex !== -1;
                return (
                  <li key={l.id}>
                    {locked ? (
                      <span className="block rounded-lg border p-3 text-gray-400">🔒 {l.title_th}</span>
                    ) : (
                      <Link href={`/lesson/${l.slug}`}
                        className="block rounded-lg border p-3">
                        {done ? '✅' : '▶️'} {l.title_th}
                      </Link>
                    )}
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </main>
  );
}
