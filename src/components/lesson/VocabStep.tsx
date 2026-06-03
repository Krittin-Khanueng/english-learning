import { SpeakButton } from '@/components/audio/SpeakButton';
import type { VocabItem } from '@/content/schema';

export function VocabStep({ vocab }: { vocab: VocabItem[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {vocab.map((v) => (
        <li key={v.wordEn} className="rounded-xl border p-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">{v.wordEn}</span>
            <SpeakButton text={v.wordEn} />
          </div>
          <p className="text-gray-600">{v.meaningTh}</p>
          {v.exampleEn && <p className="mt-1 text-sm">{v.exampleEn} — {v.exampleTh}</p>}
        </li>
      ))}
    </ul>
  );
}
