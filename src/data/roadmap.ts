export interface RoadmapItem {
  id: string;
  text: string;
}

export interface RoadmapPhase {
  id: string;
  phase: string;
  weeks: string;
  title: string;
  desc: string;
  items: RoadmapItem[];
}

export const ROADMAP_DATA: RoadmapPhase[] = [
  {
    id: 'fase-1',
    phase: 'Fase 1',
    weeks: 'Minggu 1 – 2',
    title: 'Fondasi Aksara & Pengenalan Dasar',
    desc: 'Kuasai huruf dasar Jepang agar bisa membaca materi tanpa bergantung pada romaji.',
    items: [
      { id: 'f1-1', text: 'Menghafal 46 huruf dasar Hiragana (あ – ん)' },
      { id: 'f1-2', text: 'Memahami bunyi Dakuten (が, ざ, だ, ば), Handakuten (ぱ), dan Yoon (きゃ, しゅ)' },
      { id: 'f1-3', text: 'Menghafal 46 huruf dasar Katakana (ア – ン) untuk kata serapan' },
      { id: 'f1-4', text: 'Mempelajari pelafalan vokal panjang (Chouon) dan konsonan ganda (Sokuon っ)' },
      { id: 'f1-5', text: 'Menguasai salam sehari-hari (Aisatsu) & cara perkenalan diri (Jikoshoukai)' }
    ]
  },
  {
    id: 'fase-2',
    phase: 'Fase 2',
    weeks: 'Minggu 3 – 6',
    title: 'Tata Bahasa Dasar & Kosakata Sehari-hari',
    desc: 'Mulai menyusun kalimat sederhana dengan partikel inti dan kosakata harian.',
    items: [
      { id: 'f2-1', text: 'Pola kalimat dasar: A は B です / じゃありません' },
      { id: 'f2-2', text: 'Menguasai partikel inti: は (wa), が (ga), を (o), に (ni), で (de), の (no), へ (e)' },
      { id: 'f2-3', text: 'Kata tunjuk benda & tempat: これ/それ/あれ dan ここ/そこ/あそこ' },
      { id: 'f2-4', text: 'Angka (1–10.000), jam, menit, hari, tanggal, dan bulan' },
      { id: 'f2-5', text: 'Menghafal target 300 kosakata dasar benda, keluarga, dan aktivitas harian' }
    ]
  },
  {
    id: 'fase-3',
    phase: 'Fase 3',
    weeks: 'Minggu 7 – 10',
    title: 'Konjugasi Kata Kerja, Kata Sifat & 104 Kanji N5',
    desc: 'Perdalam perubahan bentuk kata dan kuasai 7 kelompok Kanji dasar N5.',
    items: [
      { id: 'f3-1', text: 'Perubahan Kata Kerja Golongan 1, 2, 3 ke bentuk ～ます (sopan) & ～ません' },
      { id: 'f3-2', text: 'Konjugasi bentuk ～て (permintaan ～てください, sedang berlangsung ～ています)' },
      { id: 'f3-3', text: 'Konjugasi bentuk ～ない (negatif biasa) dan ～た (lampau biasa)' },
      { id: 'f3-4', text: 'Kata Sifat い (i-keiyoushi) & Kata Sifat な (na-keiyoushi) beserta perubahannya' },
      { id: 'f3-5', text: 'Menghafal 104 Kanji dasar N5 (7 Kelompok: Angka, Waktu, Alam, Orang, Arah, Kerja, Sifat)' },
      { id: 'f3-6', text: 'Menambah perbendaharaan kosakata hingga total ±800 kata N5' }
    ]
  },
  {
    id: 'fase-4',
    phase: 'Fase 4',
    weeks: 'Minggu 11 – 12',
    title: 'Latihan Dokkai, Choukai & Simulasi Tryout',
    desc: 'Biasakan diri dengan format ujian asli JLPT N5 dan manajemen waktu.',
    items: [
      { id: 'f4-1', text: 'Latihan membaca teks pendek & pengumuman (Dokkai N5)' },
      { id: 'f4-2', text: 'Latihan mendengar percakapan harian & soal audio (Choukai N5)' },
      { id: 'f4-3', text: 'Review tata bahasa yang sering tertukar (に vs で, は vs が)' },
      { id: 'f4-4', text: 'Mengerjakan minimal 2 paket Simulasi Tryout JLPT N5 penuh dengan timer' }
    ]
  }
];

export const TOTAL_ROADMAP_ITEMS = ROADMAP_DATA.reduce(
  (sum, phase) => sum + phase.items.length,
  0
);
