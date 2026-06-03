'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Grade } from '@/lib/srs/sm2';
import { gradeCard, type DueCard } from '@/server/srs';
import { SpeakButton } from '@/components/audio/SpeakButton';

const GRADES: { g: Grade; label: string }[] = [
  { g: 'again', label: 'ลืม' }, { g: 'hard', label: 'ยาก' },
  { g: 'good', label: 'ได้' }, { g: 'easy', label: 'ง่าย' },
];

export function FlashcardReview({ cards }: { cards: DueCard[] }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = cards[i];

  if (!card) return <p className="p-6">ทบทวนครบแล้ว 🎉</p>;

  async function grade(g: Grade) {
    await gradeCard(card.vocabId, g);
    if (i + 1 >= cards.length) router.refresh();
    else { setI(i + 1); setRevealed(false); }
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <p className="text-sm text-gray-500">{i + 1} / {cards.length}</p>
      <div className="flex min-h-40 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">{card.wordEn}</span>
          <SpeakButton text={card.wordEn} />
        </div>
        {revealed && (
          <>
            <p className="text-gray-700">{card.meaningTh}</p>
            {card.exampleEn && <p className="text-sm text-gray-500">{card.exampleEn}</p>}
          </>
        )}
      </div>
      {!revealed ? (
        <button className="w-full rounded-lg bg-black p-3 text-white"
          onClick={() => setRevealed(true)}>เฉลย</button>
      ) : (
        <div className="grid w-full grid-cols-4 gap-2">
          {GRADES.map(({ g, label }) => (
            <button key={g} onClick={() => grade(g)}
              className="rounded-lg border p-3">{label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
