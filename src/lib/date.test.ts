import { expect, test } from 'vitest';
import { addDaysISO, todayISO } from './date';

test('todayISO formats yyyy-mm-dd', () => {
  expect(todayISO(new Date('2026-06-03T10:00:00Z'))).toBe('2026-06-03');
});
test('addDaysISO adds days across month boundary', () => {
  expect(addDaysISO('2026-06-30', 2)).toBe('2026-07-02');
});
