import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarProduk } from '@/data/produk';
import formatRupiah from '@/lib/formatRupiah';

export function generateStaticParams() {
  return daftarProduk.map((produk) => ({ id: produk.id }));
}

export default async function DetailProdukPage({ params }) {
  // Di Next.js 16, params berupa Promise sehingga harus di-await
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  // Jika id tidak ada di data, tampilkan halaman not-found.js
  if (!produk) {
    notFound();
  }

  return (
    <div className="space-y-5">
      <Link href="/produk" className="text-sm text-stone-700 hover:underline">
        &larr; Kembali ke katalog
      </Link>

      <article className="border border-stone-300 bg-white p-6">
        <p className="text-xs text-stone-500">{produk.kategori}</p>
        <h1 className="mt-1 text-2xl font-bold">{produk.nama}</h1>
        <p className="mt-2 text-xl">{formatRupiah(produk.harga)}</p>
        <p
          className={`mt-1 text-sm ${
            produk.stok > 0 ? 'text-green-700' : 'text-red-700'
          }`}
        >
          {produk.stok > 0 ? `Stok tersedia: ${produk.stok}` : 'Stok habis'}
        </p>

        <p className="mt-5 text-stone-700">{produk.deskripsi}</p>

        <h2 className="mt-6 font-semibold">Spesifikasi</h2>
        <table className="mt-2 w-full text-sm">
          <tbody>
            {produk.spesifikasi.map(([label, nilai]) => (
              <tr key={label} className="border-t border-stone-200">
                <td className="w-1/3 py-2 text-stone-500">{label}</td>
                <td className="py-2">{nilai}</td>
              </tr>
            ))}
            <tr className="border-t border-stone-200">
              <td className="py-2 text-stone-500">Garansi</td>
              <td className="py-2">{produk.garansi}</td>
            </tr>
          </tbody>
        </table>
      </article>
    </div>
  );
}