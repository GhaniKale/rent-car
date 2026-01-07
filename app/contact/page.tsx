import Link from 'next/link';
import { Clock, MapPin, MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <div className="bg-slate-50">
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Kontak</p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Kami siap membantu
          </h1>
          <p className="text-slate-600">
            Hubungi tim RentaDrive untuk pertanyaan, perubahan booking, atau kebutuhan kerja sama.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-slate-200/70 p-6">
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nama</label>
                  <Input placeholder="Nama lengkap" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email</label>
                  <Input type="email" placeholder="nama@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Subjek</label>
                <Input placeholder="Contoh: pertanyaan booking" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Pesan</label>
                <Textarea placeholder="Ceritakan kebutuhanmu secara singkat" />
              </div>
              <Button className="w-full">Kirim Pesan</Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="#">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat via WhatsApp
                </Link>
              </Button>
            </form>
          </Card>

          <div className="space-y-4">
            <Card className="border-slate-200/70 p-5">
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-slate-900" />
                  <div>
                    <p className="font-semibold text-slate-900">Kantor Utama</p>
                    <p>Jl. Jendral Sudirman No. 88, Jakarta</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-slate-900" />
                  <div>
                    <p className="font-semibold text-slate-900">Jam Operasional</p>
                    <p>Senin - Minggu, 08.00 - 22.00 WIB</p>
                  </div>
                </div>
              </div>
            </Card>
            <Card className="border-dashed border-slate-300 bg-slate-100 p-6 text-center text-sm text-slate-500">
              Placeholder Map Lokasi
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
