import { expect, test } from 'vitest';
import { units } from './index';

test('all authored units pass schema validation', () => {
  expect(units.length).toBeGreaterThanOrEqual(2);
  const slugs = units.flatMap((u) => u.lessons.map((l) => l.slug));
  expect(new Set(slugs).size).toBe(slugs.length); // lesson slugs unique
});
