import { SpeakButton } from '@/components/audio/SpeakButton';
import type { Lesson } from '@/content/schema';

export function DialogueStep({ dialogue }: { dialogue: Lesson['dialogue'] }) {
  return (
    <div className="flex flex-col gap-2">
      {dialogue.map((line, i) => (
        <div key={i} className="rounded-xl border p-3">
          <div className="flex items-center justify-between">
            <span><b>{line.speaker}:</b> {line.en}</span>
            <SpeakButton text={line.en} />
          </div>
          {line.th && <p className="text-sm text-gray-500">{line.th}</p>}
        </div>
      ))}
    </div>
  );
}
