import { describe, expect, test } from 'vitest';
import { UnitSchema } from './schema';

const validUnit = {
  slug: 'unit-02-greetings',
  phase: 1,
  titleTh: 'ทักทาย & แนะนำตัว',
  titleEn: 'Greetings & Introductions',
  lessons: [
    {
      slug: 'l-greetings-01',
      titleTh: 'คำทักทายพื้นฐาน',
      goalTh: 'จบบทนี้คุณจะทักทายเป็นภาษาอังกฤษได้',
      vocab: [{ wordEn: 'hello', meaningTh: 'สวัสดี' }],
      dialogue: [{ speaker: 'A', en: 'Hello!', th: 'สวัสดี!' }],
      grammar: { titleTh: 'การทักทาย', bodyTh: 'ใช้ hello ได้ทุกเวลา' },
      quiz: [{ type: 'choice', promptTh: 'แปลว่าอะไร', question: 'hello', options: ['สวัสดี', 'ลาก่อน'], answerIndex: 0 }],
    },
  ],
};

describe('UnitSchema', () => {
  test('accepts a valid unit', () => {
    expect(() => UnitSchema.parse(validUnit)).not.toThrow();
  });

  test('rejects a unit with no lessons', () => {
    expect(() => UnitSchema.parse({ ...validUnit, lessons: [] })).toThrow();
  });

  test('rejects a quiz choice whose answerIndex is negative', () => {
    const bad = structuredClone(validUnit);
    bad.lessons[0].quiz[0].answerIndex = -1;
    expect(() => UnitSchema.parse(bad)).toThrow();
  });

  test('rejects a choice whose answerIndex is out of bounds', () => {
    const bad = structuredClone(validUnit);
    bad.lessons[0].quiz[0].answerIndex = 5; // only 2 options
    expect(() => UnitSchema.parse(bad)).toThrow();
  });
});
