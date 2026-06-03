import type { QuizQuestion } from '@/content/schema';

export type Answer = number | string;

const norm = (s: string) => s.trim().toLowerCase();

export function isCorrect(q: QuizQuestion, answer: Answer): boolean {
  switch (q.type) {
    case 'choice':
    case 'listen':
      return answer === q.answerIndex;
    case 'fill':
      return typeof answer === 'string' && norm(answer) === norm(q.answer);
  }
}

export function scoreQuiz(questions: QuizQuestion[], answers: Answer[]): number {
  if (questions.length === 0) return 0;
  const correct = questions.reduce(
    (n, q, i) => n + (isCorrect(q, answers[i]) ? 1 : 0), 0);
  return Math.round((correct / questions.length) * 100);
}
