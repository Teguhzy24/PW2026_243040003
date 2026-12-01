import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="border border-stone-300 bg-white p-10 text-center">
      <p className="text-4xl font-bold">404</p>
      <h1 className="mt-3 text-xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-stone-600">
        Alamat yang Anda buka tidak tersedia, atau produk yang dicari tidak ada di
        katalog.
      </p>
      <Link
        href="/produk"
        className="mt-5 inline-block bg-stone-900 px-5 py-2.5 text-sm text-white hover:bg-stone-700"
      >
        Kembali ke katalog
      </Link>
    </div>
  );
}