import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BadgeCheck,
  Car,
  Fuel,
  Luggage,
  ShieldCheck,
  Star,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cars } from '@/lib/data';
import { formatCurrency } from '@/lib/format';

interface CarDetailPageProps {
  params: { slug: string };
}

export default function CarDetailPage({ params }: CarDetailPageProps) {
  const car = cars.find((item) => item.slug === params.slug);

  if (!car) {
    notFound();
  }

  return (
    <div className="bg-slate-50">
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 space-y-4">
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white shadow">
              <img
                src={car.image}
                alt={car.name}
                className="h-[320px] w-full object-cover md:h-[420px]"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {car.gallery.map((image) => (
                <div
                  key={image}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <img src={image} alt={car.name} className="h-40 w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="font-display text-3xl font-semibold text-slate-900">
                  {car.name}
                </h1>
                {car.badge && <span className="text-xs text-slate-500">{car.badge}</span>}
              </div>
              <div className="flex items-center gap-2 text-sm text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" />
                {car.rating} - {car.category.toUpperCase()}
              </div>
              <p className="text-slate-600">
                Mobil {car.category} dengan performa stabil dan kabin lega untuk perjalanan nyaman.
              </p>
            </div>

            <Card className="border-slate-200/70 p-5">
              <p className="text-sm font-semibold text-slate-900">Spesifikasi</p>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4" /> {car.seats} kursi
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4" /> {car.transmission}
                </div>
                <div className="flex items-center gap-2">
                  <Fuel className="h-4 w-4" /> {car.fuel}
                </div>
                <div className="flex items-center gap-2">
                  <Luggage className="h-4 w-4" /> {car.luggage}
                </div>
              </div>
            </Card>

            <Card className="border-slate-200/70 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Harga per hari</p>
                  <p className="text-2xl font-semibold text-slate-900">
                    {formatCurrency(car.pricePerDay)}
                  </p>
                </div>
                <Button asChild className="gap-2">
                  <Link href="/booking">Booking Mobil Ini</Link>
                </Button>
              </div>
              <div className="mt-4 border-t border-dashed border-slate-200 pt-4 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Tarif harian</span>
                  <span>{formatCurrency(car.pricePerDay)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>Estimasi bahan bakar</span>
                  <span>Termasuk dalam paket</span>
                </div>
                <div className="mt-2 flex items-center justify-between font-semibold text-slate-900">
                  <span>Total harian</span>
                  <span>{formatCurrency(car.pricePerDay)}</span>
                </div>
              </div>
            </Card>

            <Card className="border-slate-200/70 p-5">
              <p className="text-sm font-semibold text-slate-900">Syarat & Ketentuan</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  SIM A aktif dan KTP yang masih berlaku.
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Deposit akan dikembalikan setelah inspeksi kendaraan.
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Penggunaan di luar kota perlu konfirmasi admin.
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
