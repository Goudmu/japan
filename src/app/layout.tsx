import type { Metadata } from 'next';
import { Inter, Noto_Sans_JP } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nihongo Studio — Pembelajaran Bahasa Jepang JLPT N5 & N4',
  description:
    'Aplikasi panduan dan pembelajaran mandiri bahasa Jepang JLPT N5 & N4: Roadmap terstruktur, Aksara Hiragana & Katakana, Kanji, Kosakata, Tata Bahasa (Bunpou), dan Latihan Soal interaktif.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${notoSansJP.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-sakura-100 selection:text-sakura-700">
        {children}
      </body>
    </html>
  );
}
