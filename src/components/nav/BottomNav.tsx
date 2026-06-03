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
