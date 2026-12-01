import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'NEXORA - Toko Gadget',
  description: 'Katalog toko gadget NEXORA dibuat dengan Next.js dan App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">{children}</main>

        <footer className="border-t border-stone-300 bg-white py-4 text-center text-sm text-stone-500">
          NEXORA &copy; 2026 - Tugas Praktikum Web Pertemuan 3
        </footer>
      </body>
    </html>
  );
}