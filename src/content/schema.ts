import { z } from 'zod';

export const VocabItemSchema = z.object({
  wordEn: z.string().min(1),
  meaningTh: z.string().min(1),
  exampleEn: z.string().optional(),
  exampleTh: z.string().optional(),
  partOfSpeech: z.string().optional(),
});

export const DialogueLineSchema = z.object({
  speaker: z.string().min(1),
  en: z.string().min(1),
  th: z.string().optional(),
});

export const QuizQuestionSchema = z
  .discriminatedUnion('type', [
    z.object({
      type: z.literal('choice'),
      promptTh: z.string(),
      question: z.string(),
      options: z.array(z.string()).min(2),
      answerIndex: z.number().int().nonnegative(),
    }),
    z.object({
      type: z.literal('fill'),
      promptTh: z.string(),
      sentence: z.string(),
      answer: z.string().min(1),
    }),
    z.object({
      type: z.literal('listen'),
      audioText: z.string().min(1),
      options: z.array(z.string()).min(2),
      answerIndex: z.number().int().nonnegative(),
    }),
  ])
  .superRefine((q, ctx) => {
    if ((q.type === 'choice' || q.type === 'listen') && q.answerIndex >= q.options.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'answerIndex out of bounds' });
    }
  });

export const LessonSchema = z.object({
  slug: z.string().min(1),
  titleTh: z.string().min(1),
  goalTh: z.string().min(1),
  vocab: z.array(VocabItemSchema).min(1),
  dialogue: z.array(DialogueLineSchema).default([]),
  grammar: z.object({ titleTh: z.string(), bodyTh: z.string() }).optional(),
  quiz: z.array(QuizQuestionSchema).min(1),
});

export const UnitSchema = z.object({
  slug: z.string().min(1),
  phase: z.number().int().min(1).max(4),
  titleTh: z.string().min(1),
  titleEn: z.string().min(1),
  descriptionTh: z.string().optional(),
  lessons: z.array(LessonSchema).min(1),
});

export type Unit = z.infer<typeof UnitSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type VocabItem = z.infer<typeof VocabItemSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;
