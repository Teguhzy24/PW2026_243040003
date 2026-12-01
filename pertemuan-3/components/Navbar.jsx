'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/produk', label: 'Produk' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-stone-300 bg-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-wide text-stone-900">
          NEXORA
        </Link>

        <ul className="flex items-center gap-1">
          {daftarLink.map((item) => {
            // Beranda hanya aktif jika persis di "/", menu lain aktif juga di halaman turunannya
            const aktif =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-3 py-2 text-sm ${
                    aktif
                      ? 'border-b-2 border-stone-900 font-semibold text-stone-900'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}