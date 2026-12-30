import type { RoadmapPhase } from '@/data/roadmap';

export const N4_ROADMAP_DATA: RoadmapPhase[] = [
  {
    id: 'n4-fase-1',
    phase: 'Fase 1',
    weeks: 'Minggu 1 – 4',
    title: 'Transisi N5 → N4 & Bentuk Potensial / Keinginan',
    desc: 'Perkuat pondasi konjugasi bentuk biasa (futsuukei) dan mulai kuasai bentuk kemampuan serta rencana.',
    items: [
      { id: 'n4-f1-1', text: 'Review bentuk biasa (kamus, ～ない, ～た, ～なかった) untuk semua golongan kata kerja' },
      { id: 'n4-f1-2', text: 'Menguasai bentuk Potensial (～られる / ～える) untuk menyatakan kemampuan' },
      { id: 'n4-f1-3', text: 'Menguasai bentuk Kehendak / Volitional (～ようと思う, ～つもりだ, ～予定だ)' },
      { id: 'n4-f1-4', text: 'Membedakan kata kerja Transitif (他動詞) & Intransitif (自動詞) dasar' },
      { id: 'n4-f1-5', text: 'Menghafal kelompok awal 50 Kanji N4 (Waktu, Musim & Aktivitas)' },
    ],
  },
  {
    id: 'n4-fase-2',
    phase: 'Fase 2',
    weeks: 'Minggu 5 – 8',
    title: 'Pengandaian, Saran & Perubahan Kondisi',
    desc: 'Pelajari nuansa berbagai pola syarat (～ば, ～たら, ～なら, ～と) serta ungkapan sehari-hari yang lebih alami.',
    items: [
      { id: 'n4-f2-1', text: 'Membedakan 4 bentuk pengandaian: ～と, ～ば, ～たら, dan ～なら' },
      { id: 'n4-f2-2', text: 'Menguasai pola pengalaman, saran & kebiasaan (～たことがある, ～ほうがいい, ～てみる)' },
      { id: 'n4-f2-3', text: 'Menguasai nuansa ～てしまう (selesai / tidak sengaja) dan ～ておく (persiapan)' },
      { id: 'n4-f2-4', text: 'Pola kemudahan/kesulitan (～やすい / ～にくい) dan perubahan (～ようになる)' },
      { id: 'n4-f2-5', text: 'Menambah hafalan hingga 100 Kanji N4 & 350 kosakata baru N4' },
    ],
  },
  {
    id: 'n4-fase-3',
    phase: 'Fase 3',
    weeks: 'Minggu 9 – 12',
    title: 'Pasif, Kausatif, Memberi-Menerima & Keigo Dasar',
    desc: 'Kuasai struktur kalimat tingkat menengah dasar yang paling sering muncul di ujian JLPT N4.',
    items: [
      { id: 'n4-f3-1', text: 'Menguasai Bentuk Pasif (受身形: ～られる) & Kausatif (使役形: ～させる)' },
      { id: 'n4-f3-2', text: 'Membedakan ～てあげる, ～てくれる, dan ～てもらう sesuai sudut pandang pembicara' },
      { id: 'n4-f3-3', text: 'Menguasai ungkapan dugaan & kutipan (～そうだ, ～ようだ, ～かもしれない, ～と言っていた)' },
      { id: 'n4-f3-4', text: 'Mengenal dasar Bahasa Sopan Keigo: Sonkeigo (お～になる) & Kenjougo (お～する)' },
      { id: 'n4-f3-5', text: 'Menyelesaikan target 230 Kanji N4 & 871 kosakata N4' },
    ],
  },
  {
    id: 'n4-fase-4',
    phase: 'Fase 4',
    weeks: 'Minggu 13 – 16',
    title: 'Pemantapan Dokkai, Choukai & Tryout JLPT N4',
    desc: 'Latih kecepatan membaca teks menengah pendek, memahami percakapan alami, dan simulasi ujian.',
    items: [
      { id: 'n4-f4-1', text: 'Latihan membaca email, pengumuman & esai pendek (Dokkai N4)' },
      { id: 'n4-f4-2', text: 'Latihan menyimak percakapan kecepatan alami dengan bentuk kasual & keigo (Choukai N4)' },
      { id: 'n4-f4-3', text: 'Review pola yang sering tertukar (～そうだ kabar vs tampilan, ～てある vs ～ている)' },
      { id: 'n4-f4-4', text: 'Mengerjakan minimal 2 paket Simulasi Tryout JLPT N4 penuh dengan batas waktu' },
    ],
  },
];

export const N4_TOTAL_ROADMAP_ITEMS = N4_ROADMAP_DATA.reduce(
  (sum, phase) => sum + phase.items.length,
  0
);
