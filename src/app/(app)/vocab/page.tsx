import { createClient } from '@/lib/supabase/server';
import { SpeakButton } from '@/components/audio/SpeakButton';

type VocabRow = { word_en: string; meaning_th: string };
type SrsCardRow = { vocab_id: string; due_date: string; vocab: VocabRow | VocabRow[] | null };

export default async function VocabPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data } = await supabase
    .from('srs_cards')
    .select('vocab_id, due_date, vocab(word_en, meaning_th)')
    .eq('user_id', user!.id)
    .order('due_date');
  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">คลังคำศัพท์ ({data?.length ?? 0})</h1>
      <ul className="flex flex-col gap-2">
        {(data ?? [] as SrsCardRow[]).map((r) => {
          const vocab = (Array.isArray(r.vocab) ? r.vocab[0] : r.vocab) as VocabRow;
          return (
            <li key={r.vocab_id} className="flex items-center justify-between rounded-lg border p-3">
              <span><b>{vocab.word_en}</b> — {vocab.meaning_th}</span>
              <span className="flex items-center gap-2">
                <SpeakButton text={vocab.word_en} />
                <span className="text-xs text-gray-400">ทบทวน {r.due_date}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
