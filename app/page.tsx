import Link from 'next/link';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Headphones,
  MapPinned,
  ShieldCheck,
  Star,
} from 'lucide-react';

import { BookingWidget } from '@/components/site/booking-widget';
import { HomeFaq } from '@/components/site/home-faq';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  bookingSteps,
  cars,
  promotions,
  testimonials,
  trustBadges,
} from '@/lib/data';
import { formatCurrency } from '@/lib/format';

export default function Home() {
  const featuredCars = cars.slice(0, 6);

  return (
    <div className="bg-slate-50">
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div className="space-y-6">
            <Badge className="w-fit bg-slate-900 text-white">
              Rental Mobil Premium
            </Badge>
            <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              Sewa mobil mudah, cepat, dan terpercaya
            </h1>
            <p className="text-base text-slate-600 md:text-lg">
              Temukan mobil terbaik untuk perjalanan bisnis, liburan, hingga kebutuhan harian dengan
              proses booking dalam hitungan menit.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="gap-2">
                <Link href="/booking">
                  Booking Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/cars">Lihat Katalog</Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {trustBadges.map((badge) => (
                <Card key={badge.title} className="border-slate-200/70 p-4">
                  <p className="text-sm font-semibold text-slate-900">{badge.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{badge.description}</p>
                </Card>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-amber-200/60 blur-2xl" />
            <div className="absolute -bottom-10 right-8 h-28 w-28 rounded-full bg-blue-300/40 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-white/50 bg-white shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&q=80"
                alt="Mobil rental"
                className="h-[360px] w-full object-cover md:h-[440px]"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 pb-12">
          <BookingWidget />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Mobil Terpopuler
            </p>
            <h2 className="font-display text-3xl font-semibold text-slate-900">
              Pilihan favorit pelanggan
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/cars">Lihat semua mobil</Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCars.map((car) => (
            <Card key={car.slug} className="overflow-hidden border-slate-200/70">
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-40 w-full object-cover"
                />
                <Badge className="absolute left-4 top-4 bg-white/90 text-slate-900">
                  {car.badge ?? 'Best Seller'}
                </Badge>
              </div>
              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">{car.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-amber-500">
                    <Star className="h-4 w-4 fill-amber-500" />
                    {car.rating}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <Car className="h-4 w-4" /> {car.seats} kursi
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPinned className="h-4 w-4" /> {car.transmission}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Mulai dari</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(car.pricePerDay)}/hari
                    </p>
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/cars/${car.slug}`}>Booking Sekarang</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="cara-booking" className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Cara Booking
              </p>
              <h2 className="font-display text-3xl font-semibold text-slate-900">
                Hanya 3 langkah untuk mulai perjalanan
              </h2>
              <p className="text-slate-600">
                Proses singkat tanpa ribet. Semua detail perjalanan kamu kami rangkum dengan jelas.
              </p>
              <Button asChild className="w-fit">
                <Link href="/booking">Booking Sekarang</Link>
              </Button>
            </div>
            <div className="grid gap-4">
              {bookingSteps.map((step, index) => (
                <Card key={step.title} className="border-slate-200/70 p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
                      <p className="text-sm text-slate-600">{step.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="promo" className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Promo</p>
          <h2 className="font-display text-3xl font-semibold text-slate-900">
            Promo perjalanan terbaik untukmu
          </h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {promotions.map((promo) => (
            <Card key={promo.title} className="border-slate-200/70 p-6">
              <Badge variant="secondary" className="mb-4">
                {promo.badge}
              </Badge>
              <h3 className="text-lg font-semibold text-slate-900">{promo.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{promo.description}</p>
              <Button asChild variant="ghost" className="mt-4 p-0">
                <Link href="/booking" className="flex items-center gap-2 text-slate-900">
                  Booking Sekarang <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Kenapa RentaDrive
              </p>
              <h2 className="font-display text-3xl font-semibold text-slate-900">
                Layanan terpercaya untuk perjalanan tanpa khawatir
              </h2>
              <p className="text-slate-600">
                Kami memastikan setiap mobil siap pakai dengan layanan yang transparan dan dukungan
                24/7.
              </p>
              <div className="grid gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-slate-900" />
                  <p className="text-sm text-slate-700">Harga jelas, tanpa biaya tersembunyi</p>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-slate-900" />
                  <p className="text-sm text-slate-700">Inspeksi unit sebelum dan sesudah sewa</p>
                </div>
                <div className="flex items-center gap-3">
                  <Headphones className="h-5 w-5 text-slate-900" />
                  <p className="text-sm text-slate-700">Dukungan CS 24/7 multichannel</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="border-slate-200/70 p-5">
                  <p className="text-sm text-slate-600">“{testimonial.quote}”</p>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-slate-900">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">FAQ</p>
            <h2 className="font-display text-3xl font-semibold text-slate-900">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="text-slate-600">
              Butuh info lebih lanjut? Lihat jawaban singkat di sini atau hubungi tim kami.
            </p>
            <Button asChild variant="outline">
              <Link href="/contact">Kontak Kami</Link>
            </Button>
          </div>
          <HomeFaq />
        </div>
      </section>
    </div>
  );
}
