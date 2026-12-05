import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Inventaris NEXORA',
  description: 'Pengelolaan stok barang toko gadget NEXORA dengan Next.js Route Handlers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="border-b border-stone-300 bg-white">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <span className="text-lg font-bold tracking-wide">NEXORA</span>
            <div className="flex gap-5 text-sm">
              <Link href="/" className="hover:underline">Inventaris</Link>
              <Link href="/referensi" className="hover:underline">Referensi gadget</Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}