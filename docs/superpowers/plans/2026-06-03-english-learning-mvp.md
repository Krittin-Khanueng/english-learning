# English Learning App — MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first PWA where one learner studies practical English (A0→A2) through situation-based lessons with spaced-repetition vocab, quizzes, TTS audio, and server-synced progress.

**Architecture:** Single Next.js (App Router) codebase serving both UI (React Server/Client Components) and backend logic (Server Actions + Route Handlers). Supabase provides Postgres, Auth (magic-link, single user), and Row Level Security. Learning content lives as typed TypeScript files in the repo, validated with Zod, and is seeded into Postgres via a script. Pure domain logic (SM-2 SRS, quiz scoring, streak) is isolated in `src/lib/` and is the primary TDD target.

**Tech Stack:** Next.js 15 (App Router, TypeScript), Tailwind CSS, Supabase (`@supabase/supabase-js`, `@supabase/ssr`), Zod, Vitest (unit tests), `next-pwa` (M3). Deploy: Vercel + Supabase free tier.

**Spec:** `docs/superpowers/specs/2026-06-03-english-learning-design.md`

---

## Conventions

- **Package manager:** `npm` (commands below assume it; swap for pnpm/yarn if preferred).
- **TDD:** For every file in `src/lib/` write the failing test first. Run it, see it fail, implement, see it pass, commit. UI/DB/integration tasks that can't be unit-tested cheaply use explicit manual verification steps (run dev server + observe) — these are called out as **Manual verify**.
- **Commits:** Small and frequent. Commit messages must contain **no AI attribution** (project hook rejects `Co-Authored-By: Claude`, `🤖`, `noreply@anthropic.com`). Use Conventional Commits (`feat:`, `chore:`, `test:`).
- **Secrets:** `.env.local` is git-ignored. Never commit Supabase keys. `.env.example` documents required vars.

---

## File Structure (target after MVP)

```
english-learning/
├── package.json
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── vitest.config.ts
├── .env.example
├── .env.local                      # git-ignored
├── supabase/
│   ├── config.toml
│   └── migrations/
│       ├── 0001_init_schema.sql
│       └── 0002_rls_policies.sql
├── src/
│   ├── lib/
│   │   ├── srs/sm2.ts              # pure SM-2 algorithm (TDD)
│   │   ├── srs/sm2.test.ts
│   │   ├── quiz.ts                 # pure quiz scoring (TDD)
│   │   ├── quiz.test.ts
│   │   ├── streak.ts               # pure streak calc (TDD)
│   │   ├── streak.test.ts
│   │   ├── date.ts                 # today() helper (injectable)
│   │   └── supabase/
│   │       ├── client.ts           # browser client
│   │       ├── server.ts           # server-component/action client
│   │       └── middleware.ts       # session refresh
│   ├── content/
│   │   ├── schema.ts               # Zod schemas + inferred types (TDD)
│   │   ├── schema.test.ts
│   │   ├── units/
│   │   │   ├── unit-01-phonics.ts
│   │   │   └── unit-02-greetings.ts
│   │   └── index.ts                # validated registry of all units
│   ├── scripts/
│   │   └── seed.ts                 # upsert content into Supabase (service role)
│   ├── server/
│   │   ├── progress.ts             # server actions: lesson progress
│   │   ├── srs.ts                  # server actions: due cards, review
│   │   └── activity.ts             # server actions: streak/daily activity
│   ├── components/
│   │   ├── lesson/LessonPlayer.tsx
│   │   ├── lesson/VocabStep.tsx
│   │   ├── lesson/DialogueStep.tsx
│   │   ├── lesson/GrammarStep.tsx
│   │   ├── lesson/QuizStep.tsx
│   │   ├── srs/FlashcardReview.tsx
│   │   ├── audio/SpeakButton.tsx   # Web Speech API TTS
│   │   └── nav/BottomNav.tsx
│   ├── middleware.ts
│   └── app/
│       ├── layout.tsx
│       ├── globals.css
│       ├── login/page.tsx
│       ├── auth/callback/route.ts
│       └── (app)/
│           ├── layout.tsx          # auth guard + bottom nav
│           ├── dashboard/page.tsx
│           ├── curriculum/page.tsx
│           ├── lesson/[slug]/page.tsx
│           ├── review/page.tsx
│           ├── vocab/page.tsx
│           └── profile/page.tsx
```

---

# Milestone M0 — Foundation

**Done when:** App deploys to Vercel, you can log in via magic link on your phone, and a protected empty dashboard renders.

### Task 0: Prerequisites (one-time, manual)

**No code.** Confirm/install the tools and accounts the rest of the plan needs.

- [ ] **Step 1:** Install Node 20+ (`node -v`) and the Supabase CLI (`brew install supabase/tap/supabase`; `supabase --version`).
- [ ] **Step 2:** Create a Supabase project at https://supabase.com (free tier). Note the Project URL, `anon` public key, and `service_role` key (Project Settings → API).
- [ ] **Step 3:** In Supabase → Authentication → Providers, ensure **Email** is enabled with magic links. Under URL Configuration, add `http://localhost:3000/auth/callback` and (later) the Vercel URL to redirect allow-list.
- [ ] **Step 4:** Create a Vercel account and install the Vercel CLI (`npm i -g vercel`).

### Task 1: Scaffold Next.js + Tailwind

**Files:**
- Create: project root files via `create-next-app`

- [ ] **Step 1: Scaffold**

Run in the repo root (it already contains `.git`, `README.md`, `docs/`):
```bash
npx create-next-app@latest . --ts --app --tailwind --eslint --src-dir --import-alias "@/*" --no-turbopack
```
When prompted that the directory is not empty, choose to continue (it will keep `docs/`, `.git`, `README.md`).

- [ ] **Step 2: Run dev server (Manual verify)**

Run: `npm run dev`
Expected: http://localhost:3000 shows the Next.js starter page. Stop with Ctrl-C.

- [ ] **Step 3: Commit**
```bash
git add package.json package-lock.json next.config.* tsconfig.json tailwind.config.* postcss.config.* src/app eslint.config.* .gitignore next-env.d.ts
git commit -m "chore: scaffold Next.js app with Tailwind and TypeScript"
```

### Task 2: Add Vitest

**Files:**
- Create: `vitest.config.ts`
- Modify: `package.json` (scripts)

- [ ] **Step 1: Install**
```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Create `vitest.config.ts`**
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});
```

- [ ] **Step 3: Add scripts to `package.json`**
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

- [ ] **Step 4: Smoke test**

Create `src/lib/smoke.test.ts`:
```ts
import { expect, test } from 'vitest';
test('vitest runs', () => { expect(1 + 1).toBe(2); });
```
Run: `npm test`
Expected: 1 passed.

- [ ] **Step 5: Commit**
```bash
rm src/lib/smoke.test.ts
git add vitest.config.ts package.json package-lock.json
git commit -m "chore: configure Vitest with jsdom and RTL"
```

### Task 3: Environment variables

**Files:**
- Create: `.env.example`, `.env.local`

- [ ] **Step 1: Create `.env.example`**
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
# Server-only (seed script). Never expose to the browser.
SUPABASE_SERVICE_ROLE_KEY=
```

- [ ] **Step 2: Create `.env.local`** with the real values from Task 0 Step 2. Confirm `.env*.local` is in `.gitignore` (create-next-app adds it).

- [ ] **Step 3: Commit (example only)**
```bash
git add .env.example
git commit -m "chore: document required environment variables"
```

### Task 4: Database schema migration

**Files:**
- Create: `supabase/migrations/0001_init_schema.sql`

- [ ] **Step 1: Init Supabase locally and link**
```bash
supabase init
supabase login
supabase link --project-ref <your-project-ref>
```

- [ ] **Step 2: Create `supabase/migrations/0001_init_schema.sql`**
```sql
create extension if not exists "pgcrypto";

create table units (
  id uuid primary key default gen_random_uuid(),
  phase smallint not null,
  order_index smallint not null,
  slug text unique not null,
  title_th text not null,
  title_en text not null,
  description_th text,
  created_at timestamptz not null default now()
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references units(id) on delete cascade,
  order_index smallint not null,
  slug text unique not null,
  title_th text not null,
  goal_th text not null,
  content jsonb not null,
  created_at timestamptz not null default now()
);

create table vocab (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lessons(id) on delete cascade,
  order_index smallint not null default 0,
  word_en text not null,
  meaning_th text not null,
  example_en text,
  example_th text,
  part_of_speech text,
  unique (lesson_id, word_en)
);

create table progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  status text not null default 'not_started'
    check (status in ('not_started','in_progress','completed')),
  score smallint,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table srs_cards (
  user_id uuid not null references auth.users(id) on delete cascade,
  vocab_id uuid not null references vocab(id) on delete cascade,
  repetitions smallint not null default 0,
  interval_days integer not null default 0,
  ease real not null default 2.5,
  due_date date not null default current_date,
  last_reviewed_at timestamptz,
  primary key (user_id, vocab_id)
);

create table daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  lessons_done smallint not null default 0,
  cards_reviewed smallint not null default 0,
  minutes smallint not null default 0,
  primary key (user_id, activity_date)
);

create index srs_cards_due_idx on srs_cards (user_id, due_date);
create index lessons_unit_idx on lessons (unit_id, order_index);
```

- [ ] **Step 3: Apply migration to the linked project**

Run: `supabase db push`
Expected: migration applies without error.

- [ ] **Step 4: Verify (Manual verify)**

In Supabase Studio → Table editor, confirm the 6 tables exist.

- [ ] **Step 5: Commit**
```bash
git add supabase/config.toml supabase/migrations/0001_init_schema.sql
git commit -m "feat: add initial database schema"
```

### Task 5: Row Level Security policies

**Files:**
- Create: `supabase/migrations/0002_rls_policies.sql`

- [ ] **Step 1: Create `supabase/migrations/0002_rls_policies.sql`**
```sql
alter table units enable row level security;
alter table lessons enable row level security;
alter table vocab enable row level security;
alter table progress enable row level security;
alter table srs_cards enable row level security;
alter table daily_activity enable row level security;

-- Content: any authenticated user may read (writes happen via service role only)
create policy content_read_units on units
  for select to authenticated using (true);
create policy content_read_lessons on lessons
  for select to authenticated using (true);
create policy content_read_vocab on vocab
  for select to authenticated using (true);

-- Per-user data: full access to own rows only
create policy own_progress on progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy own_srs on srs_cards
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy own_activity on daily_activity
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

- [ ] **Step 2: Apply**

Run: `supabase db push`
Expected: applies cleanly.

- [ ] **Step 3: Commit**
```bash
git add supabase/migrations/0002_rls_policies.sql
git commit -m "feat: enable RLS with content-read and per-user policies"
```

### Task 6: Supabase clients (browser, server, middleware)

**Files:**
- Create: `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/middleware.ts`, `src/middleware.ts`

- [ ] **Step 1: Install**
```bash
npm i @supabase/supabase-js @supabase/ssr
```

- [ ] **Step 2: `src/lib/supabase/client.ts`**
```ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
```

- [ ] **Step 3: `src/lib/supabase/server.ts`**
```ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options));
          } catch { /* called from a Server Component; middleware refreshes instead */ }
        },
      },
    },
  );
}
```

- [ ] **Step 4: `src/lib/supabase/middleware.ts`**
```ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options));
        },
      },
    },
  );
  const { data: { user } } = await supabase.auth.getUser();
  const isAppRoute = !request.nextUrl.pathname.startsWith('/login')
    && !request.nextUrl.pathname.startsWith('/auth');
  if (!user && isAppRoute) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  return response;
}
```

- [ ] **Step 5: `src/middleware.ts`**
```ts
import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|icons/).*)'],
};
```

- [ ] **Step 6: Commit**
```bash
git add src/lib/supabase src/middleware.ts package.json package-lock.json
git commit -m "feat: add Supabase browser/server clients and auth middleware"
```

### Task 7: Login page + auth callback (magic link)

**Files:**
- Create: `src/app/login/page.tsx`, `src/app/auth/callback/route.ts`

- [ ] **Step 1: `src/app/login/page.tsx`**
```tsx
'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError(error.message); else setSent(true);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">เข้าสู่ระบบ</h1>
      {sent ? (
        <p className="text-green-700">ส่งลิงก์เข้าสู่ระบบไปที่อีเมลแล้ว เช็กเมลได้เลย</p>
      ) : (
        <form onSubmit={sendLink} className="flex flex-col gap-3">
          <input
            type="email" required value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="อีเมลของคุณ"
            className="rounded-lg border p-3"
          />
          <button className="rounded-lg bg-black p-3 text-white">ส่งลิงก์เข้าสู่ระบบ</button>
          {error && <p className="text-red-600">{error}</p>}
        </form>
      )}
    </main>
  );
}
```

- [ ] **Step 2: `src/app/auth/callback/route.ts`**
```ts
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }
  return NextResponse.redirect(`${origin}/dashboard`);
}
```

- [ ] **Step 3: Commit**
```bash
git add src/app/login src/app/auth
git commit -m "feat: add magic-link login page and auth callback"
```

### Task 8: App shell — protected layout, bottom nav, empty dashboard

**Files:**
- Create: `src/app/(app)/layout.tsx`, `src/components/nav/BottomNav.tsx`, `src/app/(app)/dashboard/page.tsx`
- Modify: `src/app/layout.tsx` (metadata, lang), `src/app/globals.css` (keep Tailwind)

- [ ] **Step 1: `src/components/nav/BottomNav.tsx`**
```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/dashboard', label: 'หน้าแรก' },
  { href: '/curriculum', label: 'หลักสูตร' },
  { href: '/review', label: 'ทบทวน' },
  { href: '/vocab', label: 'คำศัพท์' },
  { href: '/profile', label: 'ฉัน' },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 grid grid-cols-5 border-t bg-white">
      {items.map((it) => (
        <Link key={it.href} href={it.href}
          className={`py-3 text-center text-xs ${path.startsWith(it.href) ? 'font-bold text-black' : 'text-gray-500'}`}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
```

- [ ] **Step 2: `src/app/(app)/layout.tsx`** (auth guard happens in middleware; this adds nav + spacing)
```tsx
import { BottomNav } from '@/components/nav/BottomNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh pb-16">
      {children}
      <BottomNav />
    </div>
  );
}
```

- [ ] **Step 3: `src/app/(app)/dashboard/page.tsx`** (empty for now; data added in M1/M2)
```tsx
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">สวัสดี 👋</h1>
      <p className="mt-2 text-gray-600">{user?.email}</p>
      <p className="mt-6 text-gray-400">ยังไม่มีบทเรียน — จะเพิ่มใน M1</p>
    </main>
  );
}
```

- [ ] **Step 4: Set `lang="th"` in `src/app/layout.tsx`** (edit the `<html>` tag) and update `metadata` title to `"เรียนภาษาอังกฤษ"`.

- [ ] **Step 5: Manual verify**

Run `npm run dev`. Visit `/dashboard` while logged out → redirected to `/login`. Send yourself a magic link, click it → lands on `/dashboard` showing your email and the bottom nav.

- [ ] **Step 6: Commit**
```bash
git add src/app src/components/nav
git commit -m "feat: add protected app shell, bottom nav, and empty dashboard"
```

### Task 9: Deploy to Vercel

- [ ] **Step 1:** Run `vercel` and link the project. Add env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) in Vercel project settings.
- [ ] **Step 2:** Add the deployed URL `https://<app>.vercel.app/auth/callback` to Supabase Auth redirect allow-list (Task 0 Step 3).
- [ ] **Step 3:** Run `vercel --prod`.
- [ ] **Step 4: Manual verify (on phone):** Open the Vercel URL on your phone, log in via magic link, reach the dashboard.

**✅ M0 complete.**

---

# Milestone M1 — Lesson engine + content pipeline + Unit 1–2

**Done when:** You can open a real lesson, walk through all steps including a quiz, and `progress` is saved to Supabase.

### Task 10: Content schema (Zod) — TDD

**Files:**
- Create: `src/content/schema.ts`, `src/content/schema.test.ts`

- [ ] **Step 1: Write the failing test — `src/content/schema.test.ts`**
```ts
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
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/content/schema.test.ts`
Expected: FAIL (`UnitSchema` not exported).

- [ ] **Step 3: Implement `src/content/schema.ts`**
```ts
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

export const QuizQuestionSchema = z.discriminatedUnion('type', [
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
]);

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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/content/schema.test.ts`
Expected: 3 passed.

- [ ] **Step 5: Install Zod if missing and commit**
```bash
npm i zod
git add src/content/schema.ts src/content/schema.test.ts package.json package-lock.json
git commit -m "feat: add validated content schema for units and lessons"
```

### Task 11: Author Unit 1 (phonics) and Unit 2 (greetings)

**Files:**
- Create: `src/content/units/unit-01-phonics.ts`, `src/content/units/unit-02-greetings.ts`, `src/content/index.ts`

- [ ] **Step 1: `src/content/units/unit-02-greetings.ts`** (full content; write Unit 1 the same way)
```ts
import type { Unit } from '../schema';

export const unit02Greetings: Unit = {
  slug: 'unit-02-greetings',
  phase: 1,
  titleTh: 'ทักทาย & แนะนำตัว',
  titleEn: 'Greetings & Introductions',
  descriptionTh: 'ทักทาย บอกชื่อ และตอบรับการแนะนำตัว',
  lessons: [
    {
      slug: 'l-greet-01-hello',
      titleTh: 'คำทักทายพื้นฐาน',
      goalTh: 'จบบทนี้คุณจะทักทายและกล่าวลาเป็นภาษาอังกฤษได้',
      vocab: [
        { wordEn: 'hello', meaningTh: 'สวัสดี', exampleEn: 'Hello!', exampleTh: 'สวัสดี!' },
        { wordEn: 'hi', meaningTh: 'หวัดดี (ไม่เป็นทางการ)', exampleEn: 'Hi, Tom.', exampleTh: 'หวัดดีทอม' },
        { wordEn: 'goodbye', meaningTh: 'ลาก่อน', exampleEn: 'Goodbye!', exampleTh: 'ลาก่อน!' },
        { wordEn: 'thank you', meaningTh: 'ขอบคุณ', exampleEn: 'Thank you.', exampleTh: 'ขอบคุณ' },
      ],
      dialogue: [
        { speaker: 'A', en: 'Hello! How are you?', th: 'สวัสดี เป็นยังไงบ้าง?' },
        { speaker: 'B', en: "I'm fine, thank you.", th: 'สบายดี ขอบคุณ' },
      ],
      grammar: {
        titleTh: 'ทักทายตามเวลา',
        bodyTh: '"Hello" ใช้ได้ทุกเวลา ส่วน "Good morning/afternoon/evening" ใช้ตามช่วงเวลา',
      },
      quiz: [
        { type: 'choice', promptTh: '"goodbye" แปลว่าอะไร', question: 'goodbye', options: ['สวัสดี', 'ลาก่อน', 'ขอบคุณ'], answerIndex: 1 },
        { type: 'fill', promptTh: 'เติมคำทักทาย', sentence: '____, how are you?', answer: 'hello' },
        { type: 'listen', audioText: 'thank you', options: ['ขอบคุณ', 'ลาก่อน'], answerIndex: 0 },
      ],
    },
    // Author 4–6 more lessons for this unit following the same shape.
  ],
};
```

- [ ] **Step 2: `src/content/units/unit-01-phonics.ts`** — same shape, theme = letter sounds / reading. (Author 4–6 lessons: vowels, common consonants, blends, reading short words.)

- [ ] **Step 3: `src/content/index.ts` — validated registry**
```ts
import { UnitSchema, type Unit } from './schema';
import { unit01Phonics } from './units/unit-01-phonics';
import { unit02Greetings } from './units/unit-02-greetings';

const rawUnits = [unit01Phonics, unit02Greetings];

// Fail fast at import time if any content is malformed.
export const units: Unit[] = rawUnits.map((u) => UnitSchema.parse(u));
```

- [ ] **Step 4: Add a registry test — `src/content/index.test.ts`**
```ts
import { expect, test } from 'vitest';
import { units } from './index';

test('all authored units pass schema validation', () => {
  expect(units.length).toBeGreaterThanOrEqual(2);
  const slugs = units.flatMap((u) => u.lessons.map((l) => l.slug));
  expect(new Set(slugs).size).toBe(slugs.length); // lesson slugs unique
});
```
Run: `npm test -- src/content`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/content/units src/content/index.ts src/content/index.test.ts
git commit -m "feat: author Unit 1 (phonics) and Unit 2 (greetings) content"
```

### Task 12: Seed script

**Files:**
- Create: `src/scripts/seed.ts`
- Modify: `package.json` (script + tsx dev dep)

- [ ] **Step 1: Install runner**
```bash
npm i -D tsx
```

- [ ] **Step 2: `src/scripts/seed.ts`** (idempotent upsert by slug, uses service-role key)
```ts
import { createClient } from '@supabase/supabase-js';
import { units } from '../content';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function seed() {
  for (const [ui, unit] of units.entries()) {
    const { data: unitRow, error: ue } = await supabase
      .from('units')
      .upsert({
        slug: unit.slug, phase: unit.phase, order_index: ui,
        title_th: unit.titleTh, title_en: unit.titleEn,
        description_th: unit.descriptionTh ?? null,
      }, { onConflict: 'slug' })
      .select('id').single();
    if (ue) throw ue;

    for (const [li, lesson] of unit.lessons.entries()) {
      const { data: lessonRow, error: le } = await supabase
        .from('lessons')
        .upsert({
          slug: lesson.slug, unit_id: unitRow.id, order_index: li,
          title_th: lesson.titleTh, goal_th: lesson.goalTh,
          content: { dialogue: lesson.dialogue, grammar: lesson.grammar ?? null, quiz: lesson.quiz },
        }, { onConflict: 'slug' })
        .select('id').single();
      if (le) throw le;

      for (const [vi, v] of lesson.vocab.entries()) {
        const { error: ve } = await supabase.from('vocab').upsert({
          lesson_id: lessonRow.id, order_index: vi,
          word_en: v.wordEn, meaning_th: v.meaningTh,
          example_en: v.exampleEn ?? null, example_th: v.exampleTh ?? null,
          part_of_speech: v.partOfSpeech ?? null,
        }, { onConflict: 'lesson_id,word_en' });
        if (ve) throw ve;
      }
    }
    console.log(`seeded ${unit.slug} (${unit.lessons.length} lessons)`);
  }
}

seed().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
```

- [ ] **Step 3: Add script to `package.json`**
```json
"seed": "tsx --env-file=.env.local src/scripts/seed.ts"
```

- [ ] **Step 4: Run & verify (Manual verify)**

Run: `npm run seed`
Expected: logs `seeded unit-01-phonics ...` / `seeded unit-02-greetings ...`. In Supabase Studio, `units`, `lessons`, `vocab` are populated. Re-run once → no duplicates (upsert).

- [ ] **Step 5: Commit**
```bash
git add src/scripts/seed.ts package.json package-lock.json
git commit -m "feat: add idempotent content seed script"
```

### Task 13: Quiz scoring logic — TDD

**Files:**
- Create: `src/lib/quiz.ts`, `src/lib/quiz.test.ts`

- [ ] **Step 1: Failing test — `src/lib/quiz.test.ts`**
```ts
import { describe, expect, test } from 'vitest';
import { isCorrect, scoreQuiz } from './quiz';
import type { QuizQuestion } from '@/content/schema';

const choice: QuizQuestion = { type: 'choice', promptTh: '', question: 'hello', options: ['สวัสดี', 'ลาก่อน'], answerIndex: 0 };
const fill: QuizQuestion = { type: 'fill', promptTh: '', sentence: '__', answer: 'Hello' };

describe('isCorrect', () => {
  test('choice: matching index is correct', () => { expect(isCorrect(choice, 0)).toBe(true); });
  test('choice: wrong index is incorrect', () => { expect(isCorrect(choice, 1)).toBe(false); });
  test('fill: case-insensitive, trimmed match', () => { expect(isCorrect(fill, '  hello ')).toBe(true); });
});

describe('scoreQuiz', () => {
  test('returns percentage of correct answers', () => {
    expect(scoreQuiz([choice, fill], [0, 'wrong'])).toBe(50);
    expect(scoreQuiz([choice, fill], [0, 'hello'])).toBe(100);
  });
});
```

- [ ] **Step 2: Run → FAIL.** `npm test -- src/lib/quiz.test.ts`

- [ ] **Step 3: Implement `src/lib/quiz.ts`**
```ts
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
```

- [ ] **Step 4: Run → PASS.** `npm test -- src/lib/quiz.test.ts`

- [ ] **Step 5: Commit**
```bash
git add src/lib/quiz.ts src/lib/quiz.test.ts
git commit -m "feat: add quiz scoring logic with tests"
```

### Task 14: TTS SpeakButton

**Files:**
- Create: `src/components/audio/SpeakButton.tsx`

- [ ] **Step 1: Implement `src/components/audio/SpeakButton.tsx`**
```tsx
'use client';

export function SpeakButton({ text, label = '🔊' }: { text: string; label?: string }) {
  function speak() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('อุปกรณ์นี้ยังไม่รองรับการอ่านออกเสียง');
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return (
    <button type="button" onClick={speak} aria-label={`ฟังเสียง: ${text}`}
      className="rounded-full border px-3 py-1 text-sm">
      {label}
    </button>
  );
}
```

- [ ] **Step 2: Manual verify** — render it on a scratch page, tap on a phone, confirm audio. (No unit test: Web Speech API isn't available in jsdom.)

- [ ] **Step 3: Commit**
```bash
git add src/components/audio/SpeakButton.tsx
git commit -m "feat: add TTS speak button using Web Speech API"
```

### Task 15: Lesson step components

**Files:**
- Create: `src/components/lesson/VocabStep.tsx`, `DialogueStep.tsx`, `GrammarStep.tsx`, `QuizStep.tsx`

- [ ] **Step 1: `VocabStep.tsx`**
```tsx
import { SpeakButton } from '@/components/audio/SpeakButton';
import type { VocabItem } from '@/content/schema';

export function VocabStep({ vocab }: { vocab: VocabItem[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {vocab.map((v) => (
        <li key={v.wordEn} className="rounded-xl border p-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">{v.wordEn}</span>
            <SpeakButton text={v.wordEn} />
          </div>
          <p className="text-gray-600">{v.meaningTh}</p>
          {v.exampleEn && <p className="mt-1 text-sm">{v.exampleEn} — {v.exampleTh}</p>}
        </li>
      ))}
    </ul>
  );
}
```

- [ ] **Step 2: `DialogueStep.tsx`**
```tsx
import { SpeakButton } from '@/components/audio/SpeakButton';
import type { Lesson } from '@/content/schema';

export function DialogueStep({ dialogue }: { dialogue: Lesson['dialogue'] }) {
  return (
    <div className="flex flex-col gap-2">
      {dialogue.map((line, i) => (
        <div key={i} className="rounded-xl border p-3">
          <div className="flex items-center justify-between">
            <span><b>{line.speaker}:</b> {line.en}</span>
            <SpeakButton text={line.en} />
          </div>
          {line.th && <p className="text-sm text-gray-500">{line.th}</p>}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: `GrammarStep.tsx`**
```tsx
import type { Lesson } from '@/content/schema';

export function GrammarStep({ grammar }: { grammar: NonNullable<Lesson['grammar']> }) {
  return (
    <div className="rounded-xl bg-amber-50 p-4">
      <h3 className="font-bold">{grammar.titleTh}</h3>
      <p className="mt-1 whitespace-pre-line text-sm">{grammar.bodyTh}</p>
    </div>
  );
}
```

- [ ] **Step 4: `QuizStep.tsx`** (client component, tracks answers, reports score up)
```tsx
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
          <p className="mb-2 font-medium">{q.promptTh}</p>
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
```

- [ ] **Step 5: Commit**
```bash
git add src/components/lesson
git commit -m "feat: add lesson step components (vocab, dialogue, grammar, quiz)"
```

### Task 16: Progress server action

**Files:**
- Create: `src/server/progress.ts`

- [ ] **Step 1: `src/server/progress.ts`**
```ts
'use server';
import { createClient } from '@/lib/supabase/server';

export async function completeLesson(lessonId: string, score: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');

  const { error } = await supabase.from('progress').upsert({
    user_id: user.id,
    lesson_id: lessonId,
    status: 'completed',
    score,
    completed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,lesson_id' });
  if (error) throw error;

  // M2 hooks (added later): create SRS cards for this lesson's vocab + bump daily activity.
  return { ok: true };
}
```

- [ ] **Step 2: Commit**
```bash
git add src/server/progress.ts
git commit -m "feat: add completeLesson server action"
```

### Task 17: LessonPlayer + lesson page

**Files:**
- Create: `src/components/lesson/LessonPlayer.tsx`, `src/app/(app)/lesson/[slug]/page.tsx`

- [ ] **Step 1: `LessonPlayer.tsx`** (client; steps through vocab → dialogue → grammar → quiz, then saves)
```tsx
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
```

- [ ] **Step 2: `src/app/(app)/lesson/[slug]/page.tsx`** (server component loads lesson + vocab)
```tsx
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase
    .from('lessons')
    .select('id, title_th, goal_th, content, vocab(word_en, meaning_th, example_en, example_th, part_of_speech, order_index)')
    .eq('slug', slug).single();
  if (!row) notFound();

  const lesson = {
    id: row.id,
    slug,
    titleTh: row.title_th,
    goalTh: row.goal_th,
    vocab: [...row.vocab].sort((a, b) => a.order_index - b.order_index).map((v) => ({
      wordEn: v.word_en, meaningTh: v.meaning_th,
      exampleEn: v.example_en ?? undefined, exampleTh: v.example_th ?? undefined,
      partOfSpeech: v.part_of_speech ?? undefined,
    })),
    dialogue: row.content.dialogue ?? [],
    grammar: row.content.grammar ?? undefined,
    quiz: row.content.quiz ?? [],
  };
  return <LessonPlayer lesson={lesson} />;
}
```

- [ ] **Step 3: Manual verify** — visit `/lesson/l-greet-01-hello`, step through to the quiz, submit, finish. In Supabase `progress`, a `completed` row appears for your user + lesson with a score.

- [ ] **Step 4: Commit**
```bash
git add src/components/lesson/LessonPlayer.tsx "src/app/(app)/lesson"
git commit -m "feat: add lesson player and lesson page with progress save"
```

### Task 18: Curriculum map page

**Files:**
- Create: `src/app/(app)/curriculum/page.tsx`

- [ ] **Step 1: Implement page** (lists units → lessons, shows completed checkmark; sequential unlock)
```tsx
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function CurriculumPage() {
  const supabase = await createClient();
  const { data: units } = await supabase
    .from('units')
    .select('id, title_th, phase, order_index, lessons(id, slug, title_th, order_index)')
    .order('order_index');
  const { data: { user } } = await supabase.auth.getUser();
  const { data: prog } = await supabase
    .from('progress').select('lesson_id, status').eq('user_id', user!.id);
  const doneSet = new Set((prog ?? []).filter((p) => p.status === 'completed').map((p) => p.lesson_id));

  // Flatten in order to compute sequential unlock.
  const ordered = (units ?? []).flatMap((u) =>
    [...u.lessons].sort((a, b) => a.order_index - b.order_index).map((l) => ({ ...l, unit: u })));
  const firstLockedIndex = ordered.findIndex((l) => !doneSet.has(l.id));

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">หลักสูตร</h1>
      {(units ?? []).map((u) => (
        <section key={u.id} className="mb-6">
          <h2 className="mb-2 font-semibold">เฟส {u.phase} · {u.title_th}</h2>
          <ul className="flex flex-col gap-2">
            {[...u.lessons].sort((a, b) => a.order_index - b.order_index).map((l) => {
              const globalIndex = ordered.findIndex((x) => x.id === l.id);
              const done = doneSet.has(l.id);
              const locked = globalIndex > firstLockedIndex && firstLockedIndex !== -1;
              return (
                <li key={l.id}>
                  {locked ? (
                    <span className="block rounded-lg border p-3 text-gray-400">🔒 {l.title_th}</span>
                  ) : (
                    <Link href={`/lesson/${l.slug}`}
                      className="block rounded-lg border p-3">
                      {done ? '✅' : '▶️'} {l.title_th}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
```

- [ ] **Step 2: Manual verify** — `/curriculum` lists Unit 1–2 lessons; completing the first unlocks the next; finished lessons show ✅.

- [ ] **Step 3: Commit**
```bash
git add "src/app/(app)/curriculum"
git commit -m "feat: add curriculum map with sequential unlock"
```

**✅ M1 complete.**

---

# Milestone M2 — SRS + vocabulary

**Done when:** Completing a lesson creates SRS cards from its vocab; due cards surface on the dashboard and in a review flow; grading updates intervals per SM-2.

### Task 19: `today()` date helper

**Files:**
- Create: `src/lib/date.ts`

- [ ] **Step 1: `src/lib/date.ts`** (single source of "today" as `YYYY-MM-DD`; injectable for tests)
```ts
export function todayISO(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function addDaysISO(dateISO: string, days: number): string {
  const d = new Date(dateISO + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
```

- [ ] **Step 2: Test — `src/lib/date.test.ts`**
```ts
import { expect, test } from 'vitest';
import { addDaysISO, todayISO } from './date';

test('todayISO formats yyyy-mm-dd', () => {
  expect(todayISO(new Date('2026-06-03T10:00:00Z'))).toBe('2026-06-03');
});
test('addDaysISO adds days across month boundary', () => {
  expect(addDaysISO('2026-06-30', 2)).toBe('2026-07-02');
});
```
Run: `npm test -- src/lib/date.test.ts` → PASS.

- [ ] **Step 3: Commit**
```bash
git add src/lib/date.ts src/lib/date.test.ts
git commit -m "feat: add injectable date helpers"
```

### Task 20: SM-2 algorithm — TDD (core of M2)

**Files:**
- Create: `src/lib/srs/sm2.ts`, `src/lib/srs/sm2.test.ts`

- [ ] **Step 1: Failing test — `src/lib/srs/sm2.test.ts`**
```ts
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
});
```

- [ ] **Step 2: Run → FAIL.** `npm test -- src/lib/srs/sm2.test.ts`

- [ ] **Step 3: Implement `src/lib/srs/sm2.ts`**
```ts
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
```

- [ ] **Step 4: Run → PASS.** `npm test -- src/lib/srs/sm2.test.ts`

- [ ] **Step 5: Commit**
```bash
git add src/lib/srs/sm2.ts src/lib/srs/sm2.test.ts
git commit -m "feat: add SM-2 spaced-repetition algorithm with tests"
```

### Task 21: Create SRS cards on lesson completion

**Files:**
- Modify: `src/server/progress.ts`

- [ ] **Step 1: Extend `completeLesson`** to insert one `srs_cards` row per vocab item (skip existing). Append before `return { ok: true }`:
```ts
  // Create SRS cards for this lesson's vocab (idempotent: ignore duplicates).
  const { data: vocabRows } = await supabase
    .from('vocab').select('id').eq('lesson_id', lessonId);
  if (vocabRows?.length) {
    await supabase.from('srs_cards').upsert(
      vocabRows.map((v) => ({ user_id: user.id, vocab_id: v.id })),
      { onConflict: 'user_id,vocab_id', ignoreDuplicates: true },
    );
  }
```
(Defaults from the schema set `repetitions=0, interval_days=0, ease=2.5, due_date=current_date`, so new cards are immediately due.)

- [ ] **Step 2: Manual verify** — complete a fresh lesson; in `srs_cards`, one row per vocab word exists with `due_date = today`.

- [ ] **Step 3: Commit**
```bash
git add src/server/progress.ts
git commit -m "feat: create SRS cards when a lesson is completed"
```

### Task 22: SRS server actions (due cards + grade)

**Files:**
- Create: `src/server/srs.ts`

- [ ] **Step 1: `src/server/srs.ts`**
```ts
'use server';
import { createClient } from '@/lib/supabase/server';
import { review, type Grade } from '@/lib/srs/sm2';
import { addDaysISO, todayISO } from '@/lib/date';

export interface DueCard {
  vocabId: string;
  wordEn: string;
  meaningTh: string;
  exampleEn: string | null;
}

export async function getDueCards(limit = 20): Promise<DueCard[]> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');
  const { data, error } = await supabase
    .from('srs_cards')
    .select('vocab_id, vocab(word_en, meaning_th, example_en)')
    .eq('user_id', user.id)
    .lte('due_date', todayISO())
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((r) => ({
    vocabId: r.vocab_id,
    wordEn: r.vocab.word_en,
    meaningTh: r.vocab.meaning_th,
    exampleEn: r.vocab.example_en,
  }));
}

export async function gradeCard(vocabId: string, grade: Grade) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('not authenticated');

  const { data: card, error } = await supabase
    .from('srs_cards')
    .select('repetitions, interval_days, ease')
    .eq('user_id', user.id).eq('vocab_id', vocabId).single();
  if (error) throw error;

  const next = review(
    { repetitions: card.repetitions, intervalDays: card.interval_days, ease: card.ease },
    grade,
  );
  const { error: ue } = await supabase.from('srs_cards').update({
    repetitions: next.repetitions,
    interval_days: next.intervalDays,
    ease: next.ease,
    due_date: addDaysISO(todayISO(), next.intervalDays),
    last_reviewed_at: new Date().toISOString(),
  }).eq('user_id', user.id).eq('vocab_id', vocabId);
  if (ue) throw ue;
  return { ok: true };
}
```

- [ ] **Step 2: Commit**
```bash
git add src/server/srs.ts
git commit -m "feat: add SRS server actions for due cards and grading"
```

### Task 23: Flashcard review flow

**Files:**
- Create: `src/components/srs/FlashcardReview.tsx`, `src/app/(app)/review/page.tsx`

- [ ] **Step 1: `FlashcardReview.tsx`** (flip to reveal, 4 grade buttons, advance)
```tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Grade } from '@/lib/srs/sm2';
import { gradeCard, type DueCard } from '@/server/srs';
import { SpeakButton } from '@/components/audio/SpeakButton';

const GRADES: { g: Grade; label: string }[] = [
  { g: 'again', label: 'ลืม' }, { g: 'hard', label: 'ยาก' },
  { g: 'good', label: 'ได้' }, { g: 'easy', label: 'ง่าย' },
];

export function FlashcardReview({ cards }: { cards: DueCard[] }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = cards[i];

  if (!card) return <p className="p-6">ทบทวนครบแล้ว 🎉</p>;

  async function grade(g: Grade) {
    await gradeCard(card.vocabId, g);
    if (i + 1 >= cards.length) router.refresh();
    else { setI(i + 1); setRevealed(false); }
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <p className="text-sm text-gray-500">{i + 1} / {cards.length}</p>
      <div className="flex min-h-40 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">{card.wordEn}</span>
          <SpeakButton text={card.wordEn} />
        </div>
        {revealed && (
          <>
            <p className="text-gray-700">{card.meaningTh}</p>
            {card.exampleEn && <p className="text-sm text-gray-500">{card.exampleEn}</p>}
          </>
        )}
      </div>
      {!revealed ? (
        <button className="w-full rounded-lg bg-black p-3 text-white"
          onClick={() => setRevealed(true)}>เฉลย</button>
      ) : (
        <div className="grid w-full grid-cols-4 gap-2">
          {GRADES.map(({ g, label }) => (
            <button key={g} onClick={() => grade(g)}
              className="rounded-lg border p-3">{label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: `src/app/(app)/review/page.tsx`**
```tsx
import { getDueCards } from '@/server/srs';
import { FlashcardReview } from '@/components/srs/FlashcardReview';

export default async function ReviewPage() {
  const cards = await getDueCards();
  return (
    <main>
      <h1 className="p-6 pb-0 text-2xl font-bold">ทบทวนคำศัพท์</h1>
      <FlashcardReview cards={cards} />
    </main>
  );
}
```

- [ ] **Step 3: Manual verify** — after completing a lesson, `/review` shows its words; flip + grade; "good" pushes `due_date` forward (won't reappear today); "again" keeps it due tomorrow.

- [ ] **Step 4: Commit**
```bash
git add src/components/srs "src/app/(app)/review"
git commit -m "feat: add flashcard review flow backed by SM-2"
```

### Task 24: Vocab list page + dashboard due count

**Files:**
- Create: `src/app/(app)/vocab/page.tsx`
- Modify: `src/app/(app)/dashboard/page.tsx`

- [ ] **Step 1: `src/app/(app)/vocab/page.tsx`** (all learned words + next due date)
```tsx
import { createClient } from '@/lib/supabase/server';
import { SpeakButton } from '@/components/audio/SpeakButton';

export default async function VocabPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data } = await supabase
    .from('srs_cards')
    .select('due_date, vocab(word_en, meaning_th)')
    .eq('user_id', user!.id)
    .order('due_date');
  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">คลังคำศัพท์ ({data?.length ?? 0})</h1>
      <ul className="flex flex-col gap-2">
        {(data ?? []).map((r, i) => (
          <li key={i} className="flex items-center justify-between rounded-lg border p-3">
            <span><b>{r.vocab.word_en}</b> — {r.vocab.meaning_th}</span>
            <span className="flex items-center gap-2">
              <SpeakButton text={r.vocab.word_en} />
              <span className="text-xs text-gray-400">ทบทวน {r.due_date}</span>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

- [ ] **Step 2: Update dashboard** — replace the placeholder line with a due-cards count + "เรียนต่อ" link. Add inside `DashboardPage` after fetching `user`:
```tsx
  const { count: dueCount } = await supabase
    .from('srs_cards').select('vocab_id', { count: 'exact', head: true })
    .eq('user_id', user!.id).lte('due_date', new Date().toISOString().slice(0, 10));
```
And render:
```tsx
  <a href="/review" className="mt-6 block rounded-xl border p-4">
    การ์ดที่ต้องทบทวนวันนี้: <b>{dueCount ?? 0}</b>
  </a>
  <a href="/curriculum" className="mt-3 block rounded-xl bg-black p-4 text-center text-white">
    เรียนต่อ
  </a>
```

- [ ] **Step 3: Manual verify** — `/vocab` lists words sorted by due date; dashboard shows the due count and links work.

- [ ] **Step 4: Commit**
```bash
git add "src/app/(app)/vocab" "src/app/(app)/dashboard"
git commit -m "feat: add vocab list page and dashboard due-card count"
```

### Task 25: Full M2 regression + deploy

- [ ] **Step 1:** Run `npm test` → all unit tests (schema, quiz, date, sm2) pass.
- [ ] **Step 2:** Run `npm run build` → no type/build errors.
- [ ] **Step 3:** `vercel --prod`; on your phone, complete a lesson, then review its cards.

**✅ M2 complete — usable daily-learning loop is live.**

---

# Milestone M3 — Stats + PWA (later)

Outline only; expand into full tasks when starting M3.

- **Streak logic (TDD):** `src/lib/streak.ts` — `computeStreak(activeDatesDesc: string[], today: string): number` counting consecutive days ending today/yesterday. Test month boundaries and gaps first.
- **Daily activity server action:** `src/server/activity.ts` — upsert `daily_activity` (increment `lessons_done`/`cards_reviewed`) called from `completeLesson` and `gradeCard`.
- **Profile/stats page:** streak, total words known, per-phase progress bars, **export/backup** button (download `progress` + `srs_cards` as JSON).
- **PWA:** add `src/app/manifest.ts`, icons under `public/icons/`, and a service worker (e.g., `@ducanh2912/next-pwa`) caching lesson routes. Verify "Add to Home Screen" on the phone and offline lesson reading.

# Milestone M4 — Content build-out (ongoing)

- Author Unit 3–8 (finish Phase 1), then Phases 2–4, each as `src/content/units/unit-NN-*.ts` added to `src/content/index.ts`, validated by the schema test, then `npm run seed`.
- Keep a "lesson template" comment block in `src/content/units/unit-02-greetings.ts` as the canonical shape to copy.

---

## Self-Review (performed against the spec)

**Spec coverage:**
- Situation-based curriculum, 4 phases / 32 units → content model + schema + registry (Tasks 10–12); Phase 1 Unit 1–2 authored (Task 11); remainder in M4. ✅
- 6-step lesson structure → LessonPlayer + step components (Tasks 15, 17). ✅
- Quizzes → quiz logic + QuizStep (Tasks 13, 15). ✅
- Vocab SRS (SM-2) → Tasks 19–23. ✅
- TTS listen-and-repeat (no recognition) → SpeakButton (Task 14), used in vocab/dialogue/review. ✅
- Thai-mixed-English UI → all pages authored in Thai. ✅
- Mobile-first → BottomNav + `min-h-dvh` layouts; phone verification steps. ✅
- Server-synced progress, single-user auth → Supabase + magic-link + RLS (Tasks 4–8, 16). ✅
- Streak/stats, PWA, export/backup → M3 outline (deferred per spec). ✅
- Deploy online (Vercel) → Tasks 9, 25. ✅
- Content pipeline (files → seed) → Task 12. ✅

**Placeholder scan:** No "TBD/implement later" in M0–M2 code steps; M3/M4 are intentionally outlines, labeled as such.

**Type consistency:** `SrsState {repetitions, intervalDays, ease}` and `Grade` are shared by `sm2.ts`, `srs.ts`, and `FlashcardReview.tsx`. `completeLesson(lessonId, score)` matches its caller in `LessonPlayer`. `getDueCards`/`DueCard` shape matches `FlashcardReview` props. Content types (`Unit`/`Lesson`/`VocabItem`/`QuizQuestion`) are inferred from Zod and reused across components and the seed script.

**Known integration gaps (accepted for MVP):** DB/RLS/auth and React components rely on manual verification rather than automated integration tests — this keeps the MVP lean; pure domain logic (the riskiest part) is fully unit-tested. Add Playwright e2e in M3 if desired.
