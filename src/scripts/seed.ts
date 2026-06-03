import { createClient } from '@supabase/supabase-js';
import { units } from '../content';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
);

async function seed() {
  for (const [ui, unit] of units.entries()) {
    const { data: unitRow, error: ue } = await supabase
      .from('units')
      .upsert({
        slug: unit.slug, phase: unit.phase, order_index: ui,
        title_th: unit.titleTh, title_en: unit.titleEn,
        description_th: unit.descriptionTh ?? null,
      }, { onConflict: 'slug' })
      .select('id').single();
    if (ue) throw ue;

    for (const [li, lesson] of unit.lessons.entries()) {
      const { data: lessonRow, error: le } = await supabase
        .from('lessons')
        .upsert({
          slug: lesson.slug, unit_id: unitRow.id, order_index: li,
          title_th: lesson.titleTh, goal_th: lesson.goalTh,
          content: { dialogue: lesson.dialogue, grammar: lesson.grammar ?? null, quiz: lesson.quiz },
        }, { onConflict: 'slug' })
        .select('id').single();
      if (le) throw le;

      for (const [vi, v] of lesson.vocab.entries()) {
        const { error: ve } = await supabase.from('vocab').upsert({
          lesson_id: lessonRow.id, order_index: vi,
          word_en: v.wordEn, meaning_th: v.meaningTh,
          example_en: v.exampleEn ?? null, example_th: v.exampleTh ?? null,
          part_of_speech: v.partOfSpeech ?? null,
        }, { onConflict: 'lesson_id,word_en' });
        if (ve) throw ve;
      }
    }
    console.log(`seeded ${unit.slug} (${unit.lessons.length} lessons)`);
  }
}

seed().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
