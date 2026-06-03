export interface SrsState {
  repetitions: number;
  intervalDays: number;
  ease: number;
}

export type Grade = 'again' | 'hard' | 'good' | 'easy';

// SM-2 quality mapping (0–5). q < 3 counts as a lapse.
const QUALITY: Record<Grade, number> = { again: 2, hard: 3, good: 4, easy: 5 };
const MIN_EASE = 1.3;

export function review(state: SrsState, grade: Grade): SrsState {
  const q = QUALITY[grade];

  // Update ease (classic SM-2 formula), clamped.
  const ease = Math.max(
    MIN_EASE,
    state.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)),
  );

  if (q < 3) {
    return { repetitions: 0, intervalDays: 1, ease };
  }

  const repetitions = state.repetitions + 1;
  let intervalDays: number;
  if (repetitions === 1) intervalDays = 1;
  else if (repetitions === 2) intervalDays = 6;
  else intervalDays = Math.round(state.intervalDays * ease);

  return { repetitions, intervalDays, ease };
}
