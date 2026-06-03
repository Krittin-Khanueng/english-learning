import { describe, expect, test } from 'vitest';
import { isCorrect, scoreQuiz } from './quiz';
import type { QuizQuestion } from '@/content/schema';

const choice: QuizQuestion = { type: 'choice', promptTh: '', question: 'hello', options: ['สวัสดี', 'ลาก่อน'], answerIndex: 0 };
const fill: QuizQuestion = { type: 'fill', promptTh: '', sentence: '__', answer: 'Hello' };
const listen: QuizQuestion = { type: 'listen', audioText: 'thank you', options: ['ขอบคุณ', 'ลาก่อน'], answerIndex: 0 };

describe('isCorrect', () => {
  test('choice: matching index is correct', () => { expect(isCorrect(choice, 0)).toBe(true); });
  test('choice: wrong index is incorrect', () => { expect(isCorrect(choice, 1)).toBe(false); });
  test('fill: case-insensitive, trimmed match', () => { expect(isCorrect(fill, '  hello ')).toBe(true); });
  test('listen: matching index is correct', () => { expect(isCorrect(listen, 0)).toBe(true); });
});

describe('scoreQuiz', () => {
  test('returns percentage of correct answers', () => {
    expect(scoreQuiz([choice, fill], [0, 'wrong'])).toBe(50);
    expect(scoreQuiz([choice, fill], [0, 'hello'])).toBe(100);
  });
});
