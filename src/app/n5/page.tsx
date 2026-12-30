import type { Metadata } from 'next';
import NihongoWorkspace from '@/components/NihongoWorkspace';

export const metadata: Metadata = {
  title: 'Nihongo N5 — Roadmap & Pembelajaran Bahasa Jepang JLPT N5',
  description:
    'Pembelajaran mandiri bahasa Jepang JLPT N5: Roadmap 12 minggu, Aksara Hiragana & Katakana, 104 Kanji, 472 Kosakata, 61 Tata Bahasa, dan ratusan latihan soal interaktif.',
};

export default function NihongoN5Page() {
  return <NihongoWorkspace level="n5" />;
}
