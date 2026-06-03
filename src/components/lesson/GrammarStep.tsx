import type { Lesson } from '@/content/schema';

export function GrammarStep({ grammar }: { grammar: NonNullable<Lesson['grammar']> }) {
  return (
    <div className="rounded-xl bg-amber-50 p-4">
      <h3 className="font-bold">{grammar.titleTh}</h3>
      <p className="mt-1 whitespace-pre-line text-sm">{grammar.bodyTh}</p>
    </div>
  );
}
