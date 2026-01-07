'use client';

import * as React from 'react';
import Link from 'next/link';
import { Car, Filter, Star } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cars } from '@/lib/data';
import { formatCurrency } from '@/lib/format';

const priceRanges = [
  { value: 'all', label: 'Semua harga' },
  { value: 'under-400', label: '< Rp400rb' },
  { value: '400-600', label: 'Rp400rb - Rp600rb' },
  { value: '600-plus', label: '> Rp600rb' },
];

const seatOptions = [
  { value: 'all', label: 'Semua kursi' },
  { value: '5', label: '5 kursi' },
  { value: '7', label: '7 kursi' },
];

const transmissionOptions = [
  { value: 'all', label: 'Semua transmisi' },
  { value: 'Automatic', label: 'Automatic' },
  { value: 'Manual', label: 'Manual' },
];

const categoryOptions = [
  { value: 'all', label: 'Semua kategori' },
  { value: 'city car', label: 'City Car' },
  { value: 'mpv', label: 'MPV' },
  { value: 'suv', label: 'SUV' },
];

export default function CarsPage() {
  const [priceRange, setPriceRange] = React.useState('all');
  const [seats, setSeats] = React.useState('all');
  const [transmission, setTransmission] = React.useState('all');
  const [category, setCategory] = React.useState('all');

  const filteredCars = React.useMemo(() => {
    return cars.filter((car) => {
      if (category !== 'all' && car.category !== category) {
        return false;
      }

      if (transmission !== 'all' && car.transmission !== transmission) {
        return false;
      }

      if (seats !== 'all' && String(car.seats) !== seats) {
        return false;
      }

      if (priceRange === 'under-400' && car.pricePerDay >= 400000) {
        return false;
      }

      if (
        priceRange === '400-600' &&
        (car.pricePerDay < 400000 || car.pricePerDay > 600000)
      ) {
        return false;
      }

      if (priceRange === '600-plus' && car.pricePerDay <= 600000) {
        return false;
      }

      return true;
    });
  }, [category, transmission, seats, priceRange]);

  return (
    <div className="bg-slate-50">
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Katalog Mobil
          </p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Pilih mobil sesuai rencana perjalanan
          </h1>
          <p className="text-slate-600">
            {filteredCars.length} mobil tersedia hari ini.
          </p>
        </div>

        <Card className="mt-8 border-slate-200/70 p-5">
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-2 font-semibold text-slate-900">
              <Filter className="h-4 w-4" />
              Filter
            </div>
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Harga" />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={seats} onValueChange={setSeats}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue placeholder="Kursi" />
              </SelectTrigger>
              <SelectContent>
                {seatOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={transmission} onValueChange={setTransmission}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Transmisi" />
              </SelectTrigger>
              <SelectContent>
                {transmissionOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <Card key={car.slug} className="overflow-hidden border-slate-200/70">
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-40 w-full object-cover"
                />
                {car.badge && (
                  <Badge className="absolute left-4 top-4 bg-white/90 text-slate-900">
                    {car.badge}
                  </Badge>
                )}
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
                  <span>{car.transmission}</span>
                  <span className="capitalize">{car.category}</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Harga per hari</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(car.pricePerDay)}
                    </p>
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/cars/${car.slug}`}>Lihat Detail</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
