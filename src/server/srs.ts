'use server';
import { createClient } from '@/lib/supabase/server';
import { review, type Grade } from '@/lib/srs/sm2';
import { addDaysISO, todayISO } from '@/lib/date';

export interface DueCard {
  vocabId: string;
  wordEn: string;
  meaningTh: string;
  exampleEn: string | null;
}

type VocabRow = { word_en: string; meaning_th: string; example_en: string | null };

export async function getDueCards(limit = 20): Promise<DueCard[]> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');
  const { data, error } = await supabase
    .from('srs_cards')
    .select('vocab_id, vocab(word_en, meaning_th, example_en)')
    .eq('user_id', user.id)
    .lte('due_date', todayISO())
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((r) => {
    const vocab = (Array.isArray(r.vocab) ? r.vocab[0] : r.vocab) as VocabRow;
    return {
      vocabId: r.vocab_id,
      wordEn: vocab.word_en,
      meaningTh: vocab.meaning_th,
      exampleEn: vocab.example_en,
    };
  });
}

export async function gradeCard(vocabId: string, grade: Grade) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');

  const { data: card, error } = await supabase
    .from('srs_cards')
    .select('repetitions, interval_days, ease')
    .eq('user_id', user.id).eq('vocab_id', vocabId).single();
  if (error) throw error;

  const next = review(
    { repetitions: card.repetitions, intervalDays: card.interval_days, ease: card.ease },
    grade,
  );
  const { error: ue } = await supabase.from('srs_cards').update({
    repetitions: next.repetitions,
    interval_days: next.intervalDays,
    ease: next.ease,
    due_date: addDaysISO(todayISO(), next.intervalDays),
    last_reviewed_at: new Date().toISOString(),
  }).eq('user_id', user.id).eq('vocab_id', vocabId);
  if (ue) throw ue;
  return { ok: true };
}
