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

  // M2 hooks (added later): create SRS cards for this lesson's vocab + bump daily activity.
  return { ok: true };
}
