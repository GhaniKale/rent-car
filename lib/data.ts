export type Car = {
  slug: string;
  name: string;
  category: 'city car' | 'mpv' | 'suv';
  seats: number;
  transmission: 'Automatic' | 'Manual';
  pricePerDay: number;
  rating: number;
  fuel: string;
  luggage: string;
  image: string;
  gallery: string[];
  badge?: string;
};

export const locations = [
  'Jakarta Pusat',
  'Bandung Dago',
  'Surabaya Tunjungan',
  'Denpasar Kuta',
  'Yogyakarta Kota',
  'Semarang Simpang Lima',
];

export const addOns = [
  { id: 'driver', label: 'Driver Profesional', price: 150000 },
  { id: 'baby-seat', label: 'Baby Seat', price: 75000 },
  { id: 'insurance', label: 'Asuransi All Risk', price: 120000 },
];

export const cars: Car[] = [
  {
    slug: 'honda-brio-sporty',
    name: 'Honda Brio Sporty',
    category: 'city car',
    seats: 5,
    transmission: 'Automatic',
    pricePerDay: 350000,
    rating: 4.8,
    fuel: 'Bensin',
    luggage: '2 koper',
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
    ],
  },
  {
    slug: 'toyota-avanza-prima',
    name: 'Toyota Avanza Prima',
    category: 'mpv',
    seats: 7,
    transmission: 'Manual',
    pricePerDay: 420000,
    rating: 4.6,
    fuel: 'Bensin',
    luggage: '3 koper',
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80',
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1200&q=80',
    ],
  },
  {
    slug: 'mitsubishi-xpander-comfort',
    name: 'Mitsubishi Xpander Comfort',
    category: 'mpv',
    seats: 7,
    transmission: 'Automatic',
    pricePerDay: 520000,
    rating: 4.7,
    fuel: 'Bensin',
    luggage: '4 koper',
    image:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80',
    ],
  },
  {
    slug: 'suzuki-ertiga-family',
    name: 'Suzuki Ertiga Family',
    category: 'mpv',
    seats: 7,
    transmission: 'Manual',
    pricePerDay: 390000,
    rating: 4.5,
    fuel: 'Bensin',
    luggage: '3 koper',
    image:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
    ],
  },
  {
    slug: 'toyota-rush-urban',
    name: 'Toyota Rush Urban',
    category: 'suv',
    seats: 7,
    transmission: 'Automatic',
    pricePerDay: 610000,
    rating: 4.7,
    fuel: 'Bensin',
    luggage: '4 koper',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
    ],
  },
  {
    slug: 'daihatsu-terios-adventure',
    name: 'Daihatsu Terios Adventure',
    category: 'suv',
    seats: 7,
    transmission: 'Manual',
    pricePerDay: 580000,
    rating: 4.6,
    fuel: 'Bensin',
    luggage: '4 koper',
    image:
      'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
    ],
  },
  {
    slug: 'honda-mobilio-smart',
    name: 'Honda Mobilio Smart',
    category: 'mpv',
    seats: 7,
    transmission: 'Automatic',
    pricePerDay: 480000,
    rating: 4.5,
    fuel: 'Bensin',
    luggage: '3 koper',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80',
    ],
  },
  {
    slug: 'toyota-innova-zenix',
    name: 'Toyota Innova Zenix',
    category: 'mpv',
    seats: 7,
    transmission: 'Automatic',
    pricePerDay: 820000,
    rating: 4.9,
    fuel: 'Hybrid',
    luggage: '5 koper',
    badge: 'Premium',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80',
    ],
  },
  {
    slug: 'hyundai-creta-prime',
    name: 'Hyundai Creta Prime',
    category: 'suv',
    seats: 5,
    transmission: 'Automatic',
    pricePerDay: 690000,
    rating: 4.7,
    fuel: 'Bensin',
    luggage: '3 koper',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80',
    ],
  },
  {
    slug: 'kia-sonet-style',
    name: 'Kia Sonet Style',
    category: 'suv',
    seats: 5,
    transmission: 'Automatic',
    pricePerDay: 620000,
    rating: 4.6,
    fuel: 'Bensin',
    luggage: '3 koper',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80',
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80',
    ],
  },
  {
    slug: 'daihatsu-ayla-eco',
    name: 'Daihatsu Ayla Eco',
    category: 'city car',
    seats: 5,
    transmission: 'Manual',
    pricePerDay: 300000,
    rating: 4.4,
    fuel: 'Bensin',
    luggage: '2 koper',
    image:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80',
    ],
  },
  {
    slug: 'suzuki-swift-urban',
    name: 'Suzuki Swift Urban',
    category: 'city car',
    seats: 5,
    transmission: 'Automatic',
    pricePerDay: 410000,
    rating: 4.6,
    fuel: 'Bensin',
    luggage: '2 koper',
    image:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80',
    ],
  },
];

export const trustBadges = [
  {
    title: 'Unit Terawat',
    description: 'Servis rutin, bersih, dan siap perjalanan jauh.',
  },
  {
    title: 'Driver Opsional',
    description: 'Pilih self-drive atau driver profesional.',
  },
  {
    title: 'CS 24/7',
    description: 'Bantuan cepat kapan pun dibutuhkan.',
  },
];

export const bookingSteps = [
  {
    title: 'Pilih Mobil',
    description: 'Bandingkan tipe mobil sesuai kebutuhan perjalanan.',
  },
  {
    title: 'Isi Data',
    description: 'Masukkan lokasi, tanggal, serta detail kontakmu.',
  },
  {
    title: 'Konfirmasi',
    description: 'Tim kami akan menghubungi untuk finalisasi.',
  },
];

export const promotions = [
  {
    title: 'Weekend Escape',
    description: 'Diskon 15% untuk sewa minimal 2 hari di akhir pekan.',
    badge: 'Hemat',
  },
  {
    title: 'Business Ready',
    description: 'Gratis driver 6 jam untuk paket sewa 3 hari.',
    badge: 'Eksklusif',
  },
  {
    title: 'Family Trip',
    description: 'Bonus baby seat untuk booking MPV/SUV.',
    badge: 'Terbatas',
  },
];

export const testimonials = [
  {
    name: 'Rina Kusuma',
    role: 'Marketing Manager',
    quote:
      'Booking cepat, unit bersih, dan driver sangat profesional. Perjalanan dinas jadi nyaman.',
  },
  {
    name: 'Dimas Prasetyo',
    role: 'Entrepreneur',
    quote:
      'Harga jelas dan customer service responsif. Mobil siap sebelum jadwal.',
  },
  {
    name: 'Alya Nur',
    role: 'Travel Blogger',
    quote:
      'Suka dengan pilihan mobilnya. Proses pickup mudah, cocok untuk jalan-jalan.',
  },
];

export const faqItems = [
  {
    question: 'Apakah bisa sewa tanpa kartu kredit?',
    answer:
      'Bisa. Pembayaran dapat dilakukan melalui transfer bank atau e-wallet.',
  },
  {
    question: 'Apakah tersedia layanan antar-jemput mobil?',
    answer:
      'Ya, tersedia layanan antar-jemput di area kota tertentu dengan biaya tambahan.',
  },
  {
    question: 'Berapa minimal durasi sewa?',
    answer:
      'Minimal durasi sewa adalah 12 jam. Paket harian tersedia untuk fleksibilitas.',
  },
  {
    question: 'Apakah ada asuransi kendaraan?',
    answer:
      'Kami menyediakan opsi asuransi all risk untuk keamanan ekstra selama perjalanan.',
  },
  {
    question: 'Bagaimana jika terjadi perubahan jadwal?',
    answer:
      'Hubungi tim kami minimal 6 jam sebelum jadwal untuk penyesuaian tanpa biaya.',
  },
  {
    question: 'Apakah tersedia child seat?',
    answer:
      'Tersedia baby seat dan child seat, tinggal pilih saat booking.',
  },
];
