'use server';
import { createClient } from '@/lib/supabase/server';

export async function completeLesson(lessonId: string, score: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');

  const { error } = await supabase.from('progress').upsert({
    user_id: user.id,
    lesson_id: lessonId,
    status: 'completed',
    score,
    completed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,lesson_id' });
  if (error) throw error;

  // Create SRS cards for this lesson's vocab (idempotent: ignore duplicates).
  const { data: vocabRows } = await supabase
    .from('vocab').select('id').eq('lesson_id', lessonId);
  if (vocabRows?.length) {
    await supabase.from('srs_cards').upsert(
      vocabRows.map((v) => ({ user_id: user.id, vocab_id: v.id })),
      { onConflict: 'user_id,vocab_id', ignoreDuplicates: true },
    );
  }
  return { ok: true };
}
