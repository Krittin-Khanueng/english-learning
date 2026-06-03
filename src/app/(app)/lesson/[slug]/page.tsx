import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase
    .from('lessons')
    .select('id, title_th, goal_th, content, vocab(word_en, meaning_th, example_en, example_th, part_of_speech, order_index)')
    .eq('slug', slug).single();
  if (!row) notFound();

  const vocabRows = Array.isArray(row.vocab) ? row.vocab : [];
  const lesson = {
    id: row.id,
    slug,
    titleTh: row.title_th,
    goalTh: row.goal_th,
    vocab: [...vocabRows].sort((a, b) => a.order_index - b.order_index).map((v) => ({
      wordEn: v.word_en, meaningTh: v.meaning_th,
      exampleEn: v.example_en ?? undefined, exampleTh: v.example_th ?? undefined,
      partOfSpeech: v.part_of_speech ?? undefined,
    })),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dialogue: (row.content as any).dialogue ?? [],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    grammar: (row.content as any).grammar ?? undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    quiz: (row.content as any).quiz ?? [],
  };
  return <LessonPlayer lesson={lesson} />;
}
