import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-slate-900">
            RentaDrive
          </h3>
          <p className="text-sm text-slate-600">
            Platform rental mobil yang fokus pada pengalaman perjalanan nyaman, proses cepat,
            dan armada selalu siap jalan.
          </p>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Jakarta, Bandung, Surabaya, Bali
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              021-555-2024
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              support@rentadrive.id
            </div>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Navigasi
          </h4>
          <div className="flex flex-col gap-2 text-slate-600">
            <Link href="/cars" className="hover:text-slate-900">
              Katalog Mobil
            </Link>
            <Link href="/booking" className="hover:text-slate-900">
              Booking Online
            </Link>
            <Link href="/contact" className="hover:text-slate-900">
              Kontak
            </Link>
            <Link href="/#promo" className="hover:text-slate-900">
              Promo
            </Link>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Dapatkan Promo
          </h4>
          <p className="text-sm text-slate-600">
            Dapatkan info diskon dan penawaran eksklusif mingguan.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input placeholder="Email kamu" type="email" />
            <Button className="whitespace-nowrap">Langganan</Button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500">
        (c) 2026 RentaDrive. Semua hak dilindungi.
      </div>
    </footer>
  );
}
