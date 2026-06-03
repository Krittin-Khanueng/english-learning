import { describe, expect, test } from 'vitest';
import { review, type SrsState } from './sm2';

const fresh: SrsState = { repetitions: 0, intervalDays: 0, ease: 2.5 };

describe('SM-2 review', () => {
  test('first "good" sets interval to 1 day and repetitions to 1', () => {
    const r = review(fresh, 'good');
    expect(r.repetitions).toBe(1);
    expect(r.intervalDays).toBe(1);
  });

  test('second "good" sets interval to 6 days', () => {
    const r = review({ repetitions: 1, intervalDays: 1, ease: 2.5 }, 'good');
    expect(r.repetitions).toBe(2);
    expect(r.intervalDays).toBe(6);
  });

  test('third "good" multiplies previous interval by ease (rounded)', () => {
    const r = review({ repetitions: 2, intervalDays: 6, ease: 2.5 }, 'good');
    expect(r.intervalDays).toBe(15); // round(6 * 2.5)
  });

  test('"again" resets repetitions and interval', () => {
    const r = review({ repetitions: 5, intervalDays: 40, ease: 2.6 }, 'again');
    expect(r.repetitions).toBe(0);
    expect(r.intervalDays).toBe(1);
  });

  test('ease never drops below 1.3', () => {
    let s: SrsState = { repetitions: 3, intervalDays: 10, ease: 1.3 };
    s = review(s, 'again');
    expect(s.ease).toBeGreaterThanOrEqual(1.3);
  });

  test('"easy" raises ease above default', () => {
    const r = review(fresh, 'easy');
    expect(r.ease).toBeGreaterThan(2.5);
  });

  test('"hard" does not reset — increments repetitions and reduces ease', () => {
    const r = review({ repetitions: 2, intervalDays: 6, ease: 1.5 }, 'hard');
    expect(r.repetitions).toBe(3);
    expect(r.intervalDays).toBe(Math.round(6 * r.ease));
    expect(r.ease).toBeLessThan(1.5);
    expect(r.ease).toBeGreaterThanOrEqual(1.3);
  });
});
