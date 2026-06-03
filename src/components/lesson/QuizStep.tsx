'use client';
import { useState } from 'react';
import type { QuizQuestion } from '@/content/schema';
import { isCorrect, scoreQuiz, type Answer } from '@/lib/quiz';
import { SpeakButton } from '@/components/audio/SpeakButton';

export function QuizStep({ quiz, onDone }: { quiz: QuizQuestion[]; onDone: (score: number) => void }) {
  const [answers, setAnswers] = useState<Answer[]>(() => quiz.map(() => ''));
  const [submitted, setSubmitted] = useState(false);

  function set(i: number, a: Answer) {
    setAnswers((prev) => prev.map((p, idx) => (idx === i ? a : p)));
  }

  return (
    <div className="flex flex-col gap-4">
      {quiz.map((q, i) => (
        <div key={i} className="rounded-xl border p-4">
          {'promptTh' in q && q.promptTh && <p className="mb-2 font-medium">{q.promptTh}</p>}
          {q.type === 'choice' && (
            <>
              <p className="mb-2">{q.question}</p>
              <div className="flex flex-col gap-2">
                {q.options.map((opt, oi) => (
                  <button key={oi} onClick={() => set(i, oi)}
                    className={`rounded-lg border p-2 text-left ${answers[i] === oi ? 'border-black' : ''}`}>
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
          {q.type === 'listen' && (
            <>
              <SpeakButton text={q.audioText} label="🔊 ฟังแล้วเลือก" />
              <div className="mt-2 flex flex-col gap-2">
                {q.options.map((opt, oi) => (
                  <button key={oi} onClick={() => set(i, oi)}
                    className={`rounded-lg border p-2 text-left ${answers[i] === oi ? 'border-black' : ''}`}>
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
          {q.type === 'fill' && (
            <input className="w-full rounded-lg border p-2" placeholder={q.sentence}
              value={answers[i] as string} onChange={(e) => set(i, e.target.value)} />
          )}
          {submitted && (
            <p className={`mt-2 text-sm ${isCorrect(q, answers[i]) ? 'text-green-700' : 'text-red-600'}`}>
              {isCorrect(q, answers[i]) ? 'ถูกต้อง' : 'ลองใหม่นะ'}
            </p>
          )}
        </div>
      ))}
      {!submitted ? (
        <button className="rounded-lg bg-black p-3 text-white"
          onClick={() => setSubmitted(true)}>ตรวจคำตอบ</button>
      ) : (
        <button className="rounded-lg bg-green-700 p-3 text-white"
          onClick={() => onDone(scoreQuiz(quiz, answers))}>เรียนบทนี้จบ</button>
      )}
    </div>
  );
}
