import Link from 'next/link';
import { CarFront } from 'lucide-react';

import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Mobil', href: '/cars' },
  { label: 'Cara Booking', href: '/#cara-booking' },
  { label: 'Promo', href: '/#promo' },
  { label: 'Kontak', href: '/contact' },
];

export function Navbar() {
  return (
    <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <CarFront className="h-5 w-5" />
          </span>
          RentaDrive
        </Link>
        <nav className="flex flex-col gap-3 text-sm text-slate-600 md:flex-row md:items-center md:gap-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="w-full md:w-auto">
            <Link href="/booking">Booking Sekarang</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
