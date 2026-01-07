'use client';

import * as React from 'react';
import { Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { addOns, cars, locations } from '@/lib/data';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function BookingPage() {
  const [startDate, setStartDate] = React.useState<Date | undefined>();
  const [endDate, setEndDate] = React.useState<Date | undefined>();
  const [selectedCar, setSelectedCar] = React.useState('');
  const [selectedAddOns, setSelectedAddOns] = React.useState<string[]>([]);
  const [submitted, setSubmitted] = React.useState(false);
  const [contact, setContact] = React.useState({
    name: '',
    phone: '',
    email: '',
    pickup: '',
    dropoff: '',
    note: '',
  });

  const chosenCar = cars.find((car) => car.slug === selectedCar);

  const toggleAddon = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    toast.success('Booking berhasil! Tim kami akan segera menghubungi Anda.');
  };

  const totalAddOnPrice = selectedAddOns.reduce((total, id) => {
    const addOn = addOns.find((item) => item.id === id);
    return total + (addOn?.price ?? 0);
  }, 0);

  return (
    <div className="bg-slate-50">
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Booking</p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Form booking mobil
          </h1>
          <p className="text-slate-600">
            Isi data berikut untuk mendapatkan konfirmasi booking dari tim RentaDrive.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-slate-200/70 p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nama</label>
                  <Input
                    required
                    placeholder="Nama lengkap"
                    value={contact.name}
                    onChange={(event) =>
                      setContact((prev) => ({ ...prev, name: event.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">No HP</label>
                  <Input
                    required
                    placeholder="08xxxxxxxxxx"
                    value={contact.phone}
                    onChange={(event) =>
                      setContact((prev) => ({ ...prev, phone: event.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email</label>
                <Input
                  required
                  type="email"
                  placeholder="nama@email.com"
                  value={contact.email}
                  onChange={(event) =>
                    setContact((prev) => ({ ...prev, email: event.target.value }))
                  }
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Lokasi pickup
                  </label>
                  <Select
                    value={contact.pickup}
                    onValueChange={(value) =>
                      setContact((prev) => ({ ...prev, pickup: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih lokasi" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Lokasi dropoff
                  </label>
                  <Select
                    value={contact.dropoff}
                    onValueChange={(value) =>
                      setContact((prev) => ({ ...prev, dropoff: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih lokasi" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Tanggal mulai</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !startDate && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, 'PPP') : 'Pilih tanggal'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={startDate} onSelect={setStartDate} />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Tanggal selesai</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !endDate && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, 'PPP') : 'Pilih tanggal'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Pilih mobil</label>
                <Select value={selectedCar} onValueChange={setSelectedCar}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih mobil" />
                  </SelectTrigger>
                  <SelectContent>
                    {cars.map((car) => (
                      <SelectItem key={car.slug} value={car.slug}>
                        {car.name} - {formatCurrency(car.pricePerDay)}/hari
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700">Add-ons</label>
                <div className="space-y-2">
                  {addOns.map((addon) => (
                    <label
                      key={addon.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedAddOns.includes(addon.id)}
                          onCheckedChange={() => toggleAddon(addon.id)}
                        />
                        {addon.label}
                      </div>
                      <span className="text-slate-500">
                        +{formatCurrency(addon.price)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Catatan</label>
                <Textarea
                  placeholder="Contoh: butuh kursi bayi, request warna mobil, dll"
                  value={contact.note}
                  onChange={(event) =>
                    setContact((prev) => ({ ...prev, note: event.target.value }))
                  }
                />
              </div>
              <Button type="submit" className="w-full">
                Booking Sekarang
              </Button>
            </form>
          </Card>

          <div className="space-y-4">
            <Card className="border-slate-200/70 p-5">
              <p className="text-sm font-semibold text-slate-900">Ringkasan Harga</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Mobil pilihan</span>
                  <span>{chosenCar ? formatCurrency(chosenCar.pricePerDay) : '-'} /hari</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Add-ons</span>
                  <span>{formatCurrency(totalAddOnPrice)}</span>
                </div>
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span>Total per hari</span>
                  <span>
                    {formatCurrency((chosenCar?.pricePerDay ?? 0) + totalAddOnPrice)}
                  </span>
                </div>
              </div>
            </Card>

            {submitted && (
              <Card className="border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-emerald-700">
                      Booking berhasil dikirim
                    </p>
                    <p className="text-sm text-emerald-700">
                      Tim kami akan menghubungi kamu dalam 30 menit.
                    </p>
                    <div className="rounded-lg border border-emerald-200 bg-white p-4 text-sm text-slate-700">
                      <p className="font-semibold">Ringkasan Booking</p>
                      <div className="mt-2 space-y-1">
                        <p>Nama: {contact.name || '-'}</p>
                        <p>No HP: {contact.phone || '-'}</p>
                        <p>Mobil: {chosenCar?.name ?? '-'}</p>
                        <p>
                          Tanggal: {startDate ? format(startDate, 'PPP') : '-'} -{' '}
                          {endDate ? format(endDate, 'PPP') : '-'}
                        </p>
                        <p>Pickup: {contact.pickup || '-'}</p>
                        <p>Dropoff: {contact.dropoff || '-'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
