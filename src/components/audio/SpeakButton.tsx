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
