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
