import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          404
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-900">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 text-slate-600">
          Maaf, halaman yang kamu cari tidak tersedia. Coba kembali ke beranda.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Kembali ke Beranda</Link>
        </Button>
      </div>
    </div>
  );
}
