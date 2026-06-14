import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Jual Telur Asin Magelang & Mungkid Terbaik | Harga mulai Rp3.000',
  description: 'Cari telur asin Magelang terenak? Supplier telur asin, bebek mentah, pangon di Srikuwe Utara, Ambartawang, Mungkid. Siap grosir & hajatan. WA 087820004135.',
  keywords: [
    'telur asin Magelang', 
    'telur asin Mungkid', 
    'telur asin Ambartawang', 
    'telur asin Srikuwe Utara', 
    'jual telur asin Magelang', 
    'telur bebek Magelang', 
    'supplier telur asin Magelang', 
    'telur asin murah Magelang', 
    'telur asin untuk hajatan'
  ],
  openGraph: {
    title: 'Pusat Telur Asin & Bebek Berkualitas di Magelang',
    description: 'Pesan telur asin dan bebek langsung dari peternak lokal. Menerima pesanan hajatan, warung, reseler, dengan harga terjangkau.',
    url: 'https://telurasinmagelang.vercel.app',
    siteName: 'Telur Asin & Bebek Ambartawang',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pusat Telur Asin Magelang',
    description: 'Telur asin lokal terbaik dari Ambartawang, Mungkid, siap pesan antar via WA.',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900 scroll-smooth" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
