import type { Metadata } from 'next';
import NihongoWorkspace from '@/components/NihongoWorkspace';

export const metadata: Metadata = {
  title: 'Nihongo N4 — Roadmap & Pembelajaran Bahasa Jepang JLPT N4',
  description:
    'Pembelajaran mandiri bahasa Jepang JLPT N4: Roadmap 16 minggu, Kanji N4, Kosakata N4, Tata Bahasa N4 (potensial, pengandaian, pasif, kausatif, keigo), dan latihan soal interaktif.',
};

export default function NihongoN4Page() {
  return <NihongoWorkspace level="n4" />;
}
