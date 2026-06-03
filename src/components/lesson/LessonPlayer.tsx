'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Lesson } from '@/content/schema';
import { VocabStep } from './VocabStep';
import { DialogueStep } from './DialogueStep';
import { GrammarStep } from './GrammarStep';
import { QuizStep } from './QuizStep';
import { completeLesson } from '@/server/progress';

type LessonData = Lesson & { id: string };

export function LessonPlayer({ lesson }: { lesson: LessonData }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const steps = ['vocab', 'dialogue', 'grammar', 'quiz']
    .filter((s) => s !== 'grammar' || lesson.grammar)
    .filter((s) => s !== 'dialogue' || lesson.dialogue.length > 0);

  async function finish(score: number) {
    await completeLesson(lesson.id, score);
    router.push('/curriculum');
  }

  const current = steps[step];
  return (
    <main className="p-6 pb-24">
      <h1 className="text-xl font-bold">{lesson.titleTh}</h1>
      <p className="mb-4 text-sm text-gray-500">{lesson.goalTh}</p>

      {current === 'vocab' && <VocabStep vocab={lesson.vocab} />}
      {current === 'dialogue' && <DialogueStep dialogue={lesson.dialogue} />}
      {current === 'grammar' && lesson.grammar && <GrammarStep grammar={lesson.grammar} />}
      {current === 'quiz' && <QuizStep quiz={lesson.quiz} onDone={finish} />}

      {current !== 'quiz' && (
        <button className="mt-6 w-full rounded-lg bg-black p-3 text-white"
          onClick={() => setStep((s) => s + 1)}>ถัดไป</button>
      )}
    </main>
  );
}
